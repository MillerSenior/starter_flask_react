from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from app import db
from app.models.user import User, UserRole
from app.middleware.auth_middleware import admin_required
import sys

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()

    # Validation
    if not data or not data.get('username') or not data.get('email') or not data.get('password'):
        return jsonify({'error': 'Missing required fields'}), 400

    # Check if user already exists
    if User.query.filter_by(username=data['username']).first():
        return jsonify({'error': 'Username already exists'}), 400

    if User.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'Email already exists'}), 400

    # Create new user
    user = User(
        username=data['username'],
        email=data['email'],
        role=UserRole.regular  # Default role for registration
    )
    user.set_password(data['password'])

    db.session.add(user)
    db.session.commit()

    # Create access token
    access_token = create_access_token(identity=str(user.id))

    return jsonify({
        'message': 'User registered successfully',
        'user': user.to_dict(),
        'access_token': access_token
    }), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    print(f"[LOGIN] Login attempt for username: {data.get('username') if data else None}", flush=True, file=sys.stderr)

    if not data or not data.get('username') or not data.get('password'):
        print("[LOGIN] ERROR: Missing username or password", flush=True, file=sys.stderr)
        return jsonify({'error': 'Missing username or password'}), 400

    user = User.query.filter_by(username=data['username']).first()
    
    if not user:
        print(f"[LOGIN] ERROR: User not found: {data['username']}", flush=True, file=sys.stderr)
        return jsonify({'error': 'Invalid credentials'}), 401

    if user and user.check_password(data['password']):
        user_dict = user.to_dict()
        access_token = create_access_token(identity=str(user.id))
        print(f"[LOGIN] SUCCESS: User {user.username} (ID: {user.id}) logged in", flush=True, file=sys.stderr)
        print(f"[LOGIN] User role: {user.role.value}", flush=True, file=sys.stderr)
        print(f"[LOGIN] User dict being sent: {user_dict}", flush=True, file=sys.stderr)
        return jsonify({
            'message': 'Login successful',
            'user': user_dict,
            'access_token': access_token
        }), 200

    print(f"[LOGIN] ERROR: Invalid password for user: {data['username']}", flush=True, file=sys.stderr)
    return jsonify({'error': 'Invalid credentials'}), 401

@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():
    current_user_id = get_jwt_identity()
    print(f"[AUTH/ME] Getting current user with ID: {current_user_id}", flush=True, file=sys.stderr)
    user = User.query.get(int(current_user_id))

    if not user:
        print(f"[AUTH/ME] ERROR: User not found with ID: {current_user_id}", flush=True, file=sys.stderr)
        return jsonify({'error': 'User not found'}), 404

    user_dict = user.to_dict()
    print(f"[AUTH/ME] SUCCESS: User {user.username} (ID: {user.id})", flush=True, file=sys.stderr)
    print(f"[AUTH/ME] Role: {user.role.value}", flush=True, file=sys.stderr)
    print(f"[AUTH/ME] User dict being sent: {user_dict}", flush=True, file=sys.stderr)
    return jsonify({'user': user_dict}), 200

@auth_bp.route('/create-admin', methods=['POST'])
def create_admin():
    """Create an admin user (for initial setup)"""
    data = request.get_json()

    if not data or not data.get('username') or not data.get('email') or not data.get('password'):
        return jsonify({'error': 'Missing required fields'}), 400

    # Check if user already exists
    if User.query.filter_by(username=data['username']).first():
        return jsonify({'error': 'Username already exists'}), 400

    if User.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'Email already exists'}), 400

    # Create admin user
    user = User(
        username=data['username'],
        email=data['email'],
        role=UserRole.admin
    )
    user.set_password(data['password'])

    db.session.add(user)
    db.session.commit()

    return jsonify({
        'message': 'Admin user created successfully',
        'user': user.to_dict()
    }), 201