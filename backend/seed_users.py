#!/usr/bin/env python3
"""
Seed script to create test users in the database
Creates 2 test users if they don't already exist:
- Admin user: admin@test.com / admin123
- Regular user: user@test.com / user123
"""

import sys
import os

# Add the backend directory to Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app import create_app, db
from app.models.user import User, UserRole


def seed_users():
    """Seed test users into the database"""
    app = create_app()
    
    with app.app_context():
        print("Starting user seed process...")
        
        # Check if admin user exists
        admin_user = User.query.filter_by(email='admin@test.com').first()
        if not admin_user:
            admin_user = User(
                username='admin',
                email='admin@test.com',
                role=UserRole.admin
            )
            admin_user.set_password('admin123')
            db.session.add(admin_user)
            try:
                db.session.commit()
                print("✅ Created admin user: admin@test.com")
            except Exception as e:
                db.session.rollback()
                print(f"⚠️  Error creating admin user: {e}")
        else:
            print("ℹ️  Admin user already exists: admin@test.com")
        
        # Check if regular user exists
        regular_user = User.query.filter_by(email='user@test.com').first()
        if not regular_user:
            regular_user = User(
                username='testuser',
                email='user@test.com',
                role=UserRole.regular
            )
            regular_user.set_password('user123')
            db.session.add(regular_user)
            try:
                db.session.commit()
                print("✅ Created regular user: user@test.com")
            except Exception as e:
                db.session.rollback()
                print(f"⚠️  Error creating regular user: {e}")
        else:
            print("ℹ️  Regular user already exists: user@test.com")
        
        # Display summary
        print("\n✅ User seeding completed successfully!")
        
        total_users = User.query.count()
        admin_count = User.query.filter_by(role=UserRole.admin).count()
        regular_count = User.query.filter_by(role=UserRole.regular).count()
        
        print(f"\n📊 Database Summary:")
        print(f"   Total Users: {total_users}")
        print(f"   Admin Users: {admin_count}")
        print(f"   Regular Users: {regular_count}")
        
        print(f"\n🔑 Test Credentials:")
        print(f"   Admin: admin@test.com / admin123")
        print(f"   User: user@test.com / user123")
    
    return 0


if __name__ == "__main__":
    exit(seed_users())

