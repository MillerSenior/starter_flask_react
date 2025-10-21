from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from app.config import Config

db = SQLAlchemy()
migrate = Migrate()
jwt = JWTManager()
bcrypt = Bcrypt()

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Initialize extensions
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    bcrypt.init_app(app)
    CORS(app,
         origins=['http://localhost:5173', 'http://localhost:3000'],
         supports_credentials=True,
         allow_headers=['Content-Type', 'Authorization'],
         methods=['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'])

    # Register blueprints
    from app.routes.auth import auth_bp
    from app.routes.users import users_bp
    from app.routes.messages import messages_bp

    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(users_bp, url_prefix='/api/users')
    app.register_blueprint(messages_bp, url_prefix='/api/messages')

    # Health check endpoint with database status
    @app.route('/api/health')
    def health_check():
        from sqlalchemy import text
        from datetime import datetime
        db_status = {
            'connected': False,
            'message': 'Database connection failed'
        }
        
        try:
            # Test database connection
            with db.engine.connect() as connection:
                result = connection.execute(text('SELECT NOW()'))
                db_time = result.scalar()
                db_status['connected'] = True
                db_status['message'] = 'Database connected successfully'
                db_status['db_time'] = str(db_time)
        except Exception as e:
            db_status['message'] = f'Database error: {str(e)}'
        
        return {
            'status': 'healthy' if db_status['connected'] else 'degraded',
            'message': 'Flask backend is running!',
            'database': db_status,
            'timestamp': datetime.utcnow().isoformat()
        }

    return app