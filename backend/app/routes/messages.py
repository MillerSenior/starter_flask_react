from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.user import User, UserRole
from app.models.message import Message
from app.middleware.auth_middleware import admin_required
from datetime import datetime

messages_bp = Blueprint('messages', __name__)

@messages_bp.route('/', methods=['GET'])
@jwt_required()
def get_messages():
    current_user_id = get_jwt_identity()
    current_user = User.query.get(current_user_id)

    if not current_user:
        return jsonify({'error': 'User not found'}), 404

    # Admins can see all messages, regular users only see their own
    if current_user.role == UserRole.admin:
        messages = Message.query.order_by(Message.created_at.desc()).all()
    else:
        messages = Message.query.filter(
            (Message.sender_id == current_user_id) | (Message.receiver_id == current_user_id)
        ).order_by(Message.created_at.desc()).all()

    return jsonify({
        'messages': [msg.to_dict() for msg in messages],
        'total_count': len(messages)
    }), 200

@messages_bp.route('/conversations', methods=['GET'])
@jwt_required()
def get_conversations():
    current_user_id = get_jwt_identity()
    current_user = User.query.get(current_user_id)

    if not current_user:
        return jsonify({'error': 'User not found'}), 404

    # Get unique conversation partners
    if current_user.role == UserRole.admin:
        # Admin sees conversations with all users
        sent_messages = Message.query.with_entities(Message.receiver_id).distinct().all()
        received_messages = Message.query.with_entities(Message.sender_id).distinct().all()
    else:
        # Regular users only see conversations with admin
        sent_messages = Message.query.filter_by(sender_id=current_user_id).with_entities(Message.receiver_id).distinct().all()
        received_messages = Message.query.filter_by(receiver_id=current_user_id).with_entities(Message.sender_id).distinct().all()

    # Combine and deduplicate user IDs
    user_ids = set()
    for msg in sent_messages:
        user_ids.add(msg[0])
    for msg in received_messages:
        user_ids.add(msg[0])

    # Remove current user from the list
    user_ids.discard(current_user_id)

    # Get user details for each conversation partner
    conversations = []
    for user_id in user_ids:
        user = User.query.get(user_id)
        if user:
            # Get latest message in this conversation
            latest_message = Message.query.filter(
                ((Message.sender_id == current_user_id) & (Message.receiver_id == user_id)) |
                ((Message.sender_id == user_id) & (Message.receiver_id == current_user_id))
            ).order_by(Message.created_at.desc()).first()

            # Get unread count
            unread_count = Message.query.filter_by(sender_id=user_id, receiver_id=current_user_id, is_read=False).count()

            conversations.append({
                'user': user.to_dict(),
                'latest_message': latest_message.to_dict() if latest_message else None,
                'unread_count': unread_count
            })

    # Sort by latest message time
    conversations.sort(key=lambda x: x['latest_message']['created_at'] if x['latest_message'] else '', reverse=True)

    return jsonify({
        'conversations': conversations,
        'total_count': len(conversations)
    }), 200

@messages_bp.route('/thread/<int:other_user_id>', methods=['GET'])
@jwt_required()
def get_message_thread(other_user_id):
    current_user_id = get_jwt_identity()
    current_user = User.query.get(current_user_id)

    if not current_user:
        return jsonify({'error': 'User not found'}), 404

    other_user = User.query.get(other_user_id)
    if not other_user:
        return jsonify({'error': 'Other user not found'}), 404

    # Check if user is allowed to see this thread
    if current_user.role != UserRole.admin:
        # Regular users can only message admins
        if other_user.role != UserRole.admin:
            return jsonify({'error': 'Unauthorized'}), 403

    # Get all messages between these two users
    messages = Message.query.filter(
        ((Message.sender_id == current_user_id) & (Message.receiver_id == other_user_id)) |
        ((Message.sender_id == other_user_id) & (Message.receiver_id == current_user_id))
    ).order_by(Message.created_at.asc()).all()

    # Mark messages as read if they were sent to current user
    for message in messages:
        if message.receiver_id == current_user_id and not message.is_read:
            message.is_read = True

    db.session.commit()

    return jsonify({
        'messages': [msg.to_dict() for msg in messages],
        'other_user': other_user.to_dict()
    }), 200

@messages_bp.route('/', methods=['POST'])
@jwt_required()
def send_message():
    current_user_id = get_jwt_identity()
    current_user = User.query.get(current_user_id)

    if not current_user:
        return jsonify({'error': 'User not found'}), 404

    data = request.get_json()
    if not data or not data.get('receiver_id') or not data.get('content'):
        return jsonify({'error': 'Missing receiver_id or content'}), 400

    receiver = User.query.get(data['receiver_id'])
    if not receiver:
        return jsonify({'error': 'Receiver not found'}), 404

    # Check if user is allowed to send message to this receiver
    if current_user.role != UserRole.admin:
        # Regular users can only message admins
        if receiver.role != UserRole.admin:
            return jsonify({'error': 'You can only message administrators'}), 403

    # Create message
    message = Message(
        sender_id=current_user_id,
        receiver_id=data['receiver_id'],
        content=data['content'].strip()
    )

    db.session.add(message)
    db.session.commit()

    return jsonify({
        'message': 'Message sent successfully',
        'message_data': message.to_dict()
    }), 201

@messages_bp.route('/<int:message_id>/read', methods=['PUT'])
@jwt_required()
def mark_message_read(message_id):
    current_user_id = get_jwt_identity()
    message = Message.query.get(message_id)

    if not message:
        return jsonify({'error': 'Message not found'}), 404

    # Only receiver can mark message as read
    if message.receiver_id != current_user_id:
        return jsonify({'error': 'Unauthorized'}), 403

    message.is_read = True
    db.session.commit()

    return jsonify({
        'message': 'Message marked as read',
        'message_data': message.to_dict()
    }), 200

@messages_bp.route('/unread-count', methods=['GET'])
@jwt_required()
def get_unread_count():
    current_user_id = get_jwt_identity()
    current_user = User.query.get(current_user_id)

    if not current_user:
        return jsonify({'error': 'User not found'}), 404

    unread_count = Message.query.filter_by(receiver_id=current_user_id, is_read=False).count()

    return jsonify({'unread_count': unread_count}), 200