#!/usr/bin/env python3
"""
Database initialization script for Flask Starter
Creates the flask_starter schema and tables
"""

import psycopg2
from psycopg2 import sql
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv(os.path.join(os.path.dirname(os.path.dirname(__file__)), '.env'))

def get_database_url():
    """Get database URL and extract connection details"""
    database_url = os.environ.get('DATABASE_URL')
    if not database_url:
        raise ValueError("DATABASE_URL not found in environment variables")

    # Parse DATABASE_URL: postgresql://user:password@host:port/database
    import re
    match = re.match(r'postgresql://([^:]+):([^@]+)@([^:]+):?(\d*)/([^/]+)', database_url)
    if not match:
        raise ValueError("Invalid DATABASE_URL format")

    return {
        'user': match.group(1),
        'password': match.group(2),
        'host': match.group(3),
        'port': int(match.group(4)) if match.group(4) else 5432,
        'database': match.group(5)
    }

def create_database_and_schema():
    """Create the database and schema if they don't exist"""
    db_config = get_database_url()

    # Connect to postgres database to create flask_starter database
    try:
        conn = psycopg2.connect(
            host=db_config['host'],
            port=db_config['port'],
            user=db_config['user'],
            password=db_config['password'],
            database='postgres'  # Connect to default postgres database
        )
        conn.autocommit = True
        cursor = conn.cursor()

        # Create flask_starter database if it doesn't exist
        cursor.execute(
            sql.SQL("SELECT 1 FROM pg_database WHERE datname = %s"),
            [db_config['database']]
        )

        if not cursor.fetchone():
            print(f"Creating database: {db_config['database']}")
            cursor.execute(
                sql.SQL("CREATE DATABASE {}").format(
                    sql.Identifier(db_config['database'])
                )
            )
            print(f"Database '{db_config['database']}' created successfully")
        else:
            print(f"Database '{db_config['database']}' already exists")

        cursor.close()
        conn.close()

    except Exception as e:
        print(f"Error creating database: {e}")
        raise

def create_schema():
    """Create the flask_starter schema"""
    from app import create_app, db
    from sqlalchemy import text

    app = create_app()

    with app.app_context():
        try:
            # Create schema
            with db.engine.connect() as conn:
                conn.execute(text("CREATE SCHEMA IF NOT EXISTS flask_starter"))
                conn.commit()
            print("Schema 'flask_starter' created or already exists")

            # Create all tables
            db.create_all()
            print("All tables created successfully in flask_starter schema")

        except Exception as e:
            print(f"Error creating schema and tables: {e}")
            raise

def main():
    """Main function to initialize the database"""
    print("Starting database initialization...")

    try:
        # Create database and schema
        create_database_and_schema()
        create_schema()

        print("\n✅ Database initialization completed successfully!")
        print("📊 Database: postgres")
        print("🏷️  Schema: flask_starter")
        print("🔗 Connection:", os.environ.get('DATABASE_URL'))

    except Exception as e:
        print(f"\n❌ Database initialization failed: {e}")
        return 1

    return 0

if __name__ == "__main__":
    exit(main())