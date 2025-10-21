# Flask-React-ShadcnUI Full-Stack Application

A modern, production-ready full-stack application featuring Flask backend, React frontend with ShadcnUI components, PostgreSQL database, user management, role-based access control, and real-time messaging.

## 🎯 Features

### Backend (Flask)
- ✅ **Modular Architecture** - Separated blueprints for clean code organization
- ✅ **JWT Authentication** - Secure token-based authentication system
- ✅ **Role-Based Access Control** - Admin and regular user roles
- ✅ **RESTful API** - Well-structured API endpoints
- ✅ **Database Migrations** - SQLAlchemy with Flask-Migrate
- ✅ **Password Security** - Bcrypt hashing for secure passwords
- ✅ **CORS Support** - Cross-origin resource sharing
- ✅ **Health Checks** - Application monitoring endpoints

### Frontend (React + ShadcnUI)
- ✅ **Modern React** - Hooks-based architecture (useState, useEffect, useContext, useCallback, useMemo)
- ✅ **ShadcnUI Components** - Beautiful, accessible UI components
- ✅ **Custom Hooks** - Reusable logic for auth, users, and messages
- ✅ **Context API** - Global state management
- ✅ **React Router** - Client-side routing with protected routes
- ✅ **Axios Integration** - HTTP client with interceptors
- ✅ **Responsive Design** - Mobile-first design approach

### Features & Functionality
- ✅ **User Management** - Registration, login, profile management
- ✅ **Admin Dashboard** - User statistics, management interface
- ✅ **iPhone-Style Messaging** - Real-time chat with read/unread states
- ✅ **Role-Based UI** - Different interfaces for admin vs regular users
- ✅ **Beautiful Placeholder Pages** - Modern About, Services, Contact pages
- ✅ **Real-time Updates** - Polling for new messages and notifications
- ✅ **One-Click Deployment** - Automated startup with health checks

## 🏗️ Architecture

```
flask_starter_react/
├── backend/                    # Flask backend
│   ├── app/
│   │   ├── __init__.py        # App factory
│   │   ├── models/            # Database models
│   │   │   ├── user.py        # User model
│   │   │   └── message.py     # Message model
│   │   ├── routes/            # API routes
│   │   │   ├── auth.py        # Authentication endpoints
│   │   │   ├── users.py       # User management
│   │   │   └── messages.py    # Messaging system
│   │   ├── middleware/        # Custom middleware
│   │   │   └── auth_middleware.py
│   │   ├── utils/             # Helper functions
│   │   │   └── helpers.py
│   │   └── config.py          # Configuration
│   ├── migrations/            # Database migrations
│   ├── .env                   # Environment variables
│   ├── requirements.txt       # Python dependencies
│   └── run.py                # Application entry point
├── frontend/                  # React frontend
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── layout/        # Layout components
│   │   │   ├── admin/         # Admin components
│   │   │   ├── messages/      # Messaging components
│   │   │   ├── auth/          # Authentication components
│   │   │   └── ui/            # ShadcnUI components
│   │   ├── hooks/             # Custom hooks
│   │   │   ├── useAuth.js
│   │   │   ├── useUsers.js
│   │   │   └── useMessages.js
│   │   ├── context/           # React context
│   │   │   └── AuthContext.jsx
│   │   ├── pages/             # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── MessagesPage.jsx
│   │   │   └── AdminPage.jsx
│   │   ├── services/          # API services
│   │   │   └── api.js
│   │   ├── App.jsx            # Main app component
│   │   └── main.jsx           # App entry point
│   ├── .env                   # Environment variables
│   ├── package.json           # Node.js dependencies
│   └── vite.config.js         # Vite configuration
├── start.sh                   # Bash deployment script
├── start.py                   # Python deployment script
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites

1. **PostgreSQL** - Make sure PostgreSQL is running on localhost:5432
2. **Node.js (v16+)** - For the React frontend
3. **Python (v3.8+)** - For the Flask backend

### Installation & Startup

The easiest way to start the application is using our automated deployment scripts:

#### Option 1: Bash Script (Recommended)
```bash
./start.sh
```

#### Option 2: Python Script
```bash
python3 start.py
```

Both scripts will:
- ✅ Check PostgreSQL connection
- ✅ Create the database if needed
- ✅ Install dependencies
- ✅ Run database migrations
- ✅ Start both backend and frontend
- ✅ Perform health checks
- ✅ Display success URLs

### Manual Setup

If you prefer manual setup:

#### Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# Run database migrations
cd app
python -c "
from app import create_app, db
app = create_app()
with app.app_context():
    db.create_all()
"

# Start backend
cd ..
python run.py
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 🔧 Configuration

### Backend Environment (.env)
```env
DATABASE_URL=postgresql://postgres:password@localhost/flask_starter
SECRET_KEY=your-secret-key-change-this-in-production
JWT_SECRET=your-jwt-secret-change-this-in-production
FLASK_ENV=development
FLASK_DEBUG=True
```

### Frontend Environment (.env)
```env
VITE_API_URL=http://localhost:5000
```

## 📱 Application Access

Once started, access the application at:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## 🎮 Initial Setup

1. **Create Admin Account**
   - Visit http://localhost:5173/admin-setup
   - Create the first administrator account

2. **Register Regular Users**
   - Visit http://localhost:5173/register
   - Create regular user accounts

3. **Login and Explore**
   - Login as admin to access user management
   - Login as regular user to access messaging
   - Explore all features and pages

## 🌟 Features Showcase

### User Experience
- **Responsive Design** - Works on all devices
- **Modern UI** - Beautiful ShadcnUI components
- **Smooth Animations** - Transitions and micro-interactions
- **iPhone-Style Messaging** - Native-like chat interface
- **Real-time Updates** - Live message notifications

### Admin Experience
- **Dashboard Analytics** - User statistics and insights
- **User Management** - View, edit, and manage users
- **Role Management** - Toggle admin/regular roles
- **Message Monitoring** - View all user conversations
- **Bulk Operations** - Export and manage data

### Security Features
- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - Bcrypt for secure passwords
- **Role-Based Access** - Admin vs user permissions
- **Protected Routes** - Authentication guards
- **CORS Configuration** - Secure cross-origin requests

## 🔍 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/create-admin` - Create admin user

### Users
- `GET /api/users` - Get users (admin: all, user: self)
- `GET /api/users/:id` - Get user details
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (admin only)
- `GET /api/users/stats` - User statistics (admin only)

### Messages
- `GET /api/messages` - Get messages
- `GET /api/messages/conversations` - Get conversations
- `GET /api/messages/thread/:id` - Get message thread
- `POST /api/messages` - Send message
- `PUT /api/messages/:id/read` - Mark as read
- `GET /api/messages/unread-count` - Get unread count

## 🛠️ Development

### Adding New Features

1. **Backend Models** - Add to `backend/app/models/`
2. **Backend Routes** - Add to `backend/app/routes/`
3. **Frontend Components** - Add to `frontend/src/components/`
4. **Frontend Pages** - Add to `frontend/src/pages/`
5. **API Services** - Update `frontend/src/services/api.js`

### Database Migrations

```bash
cd backend
source venv/bin/activate
flask db init          # Initialize migrations
flask db migrate -m "description"  # Create migration
flask db upgrade        # Apply migrations
```

## 📝 Monitoring & Logs

- **Backend Logs**: `logs/backend.log`
- **Frontend Logs**: `logs/frontend.log`
- **Health Checks**: http://localhost:5000/api/health

## 🚀 Production Deployment

### Environment Variables
```env
FLASK_ENV=production
DATABASE_URL=postgresql://user:pass@host/db
SECRET_KEY=your-production-secret
JWT_SECRET=your-production-jwt-secret
```

### Security Considerations
- Change default secrets
- Use HTTPS in production
- Configure proper CORS origins
- Set up database backups
- Monitor application logs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter any issues:

1. Check the logs in the `logs/` directory
2. Ensure PostgreSQL is running
3. Verify environment variables
4. Check that ports 5000 and 5173 are available

For more help, create an issue in the repository.

---

🎉 **Enjoy your full-stack Flask-React application!** 🎉