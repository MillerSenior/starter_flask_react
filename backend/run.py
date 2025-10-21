from app import create_app, db
from app.models.user import User, UserRole
from app.models.message import Message
import os

app = create_app()

@app.shell_context_processor
def make_shell_context():
    return {'db': db, 'User': User, 'Message': Message, 'UserRole': UserRole}

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True, host='0.0.0.0', port=5001)