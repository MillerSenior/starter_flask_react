import re
from flask import jsonify

def validate_email(email):
    """Validate email format"""
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

def validate_password(password):
    """Validate password strength"""
    if len(password) < 8:
        return False, "Password must be at least 8 characters long"

    if not re.search(r'[A-Z]', password):
        return False, "Password must contain at least one uppercase letter"

    if not re.search(r'[a-z]', password):
        return False, "Password must contain at least one lowercase letter"

    if not re.search(r'\d', password):
        return False, "Password must contain at least one digit"

    return True, "Password is valid"

def create_error_response(message, status_code=400):
    """Create a standardized error response"""
    return jsonify({'error': message}), status_code

def create_success_response(message, data=None, status_code=200):
    """Create a standardized success response"""
    response = {'message': message}
    if data:
        response.update(data)
    return jsonify(response), status_code