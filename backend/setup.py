#!/usr/bin/env python3
"""
Setup script for Café Fausse backend
"""

import os
import sys
from dotenv import load_dotenv

def create_env_file():
    """Create .env file if it doesn't exist"""
    env_content = """DATABASE_URL=postgresql://username:password@localhost:5432/cafe_fausse
SECRET_KEY=your-secret-key-change-this-in-production
FLASK_ENV=development
"""
    
    if not os.path.exists('.env'):
        with open('.env', 'w') as f:
            f.write(env_content)
        print("✅ Created .env file")
    else:
        print("ℹ️  .env file already exists")

def install_dependencies():
    """Install required packages"""
    print("📦 Installing dependencies...")
    os.system('pip install -r requirements.txt')

def setup_database():
    """Initialize the database"""
    print("🗄️  Setting up database...")
    try:
        from app import app, db
        with app.app_context():
            db.create_all()
        print("✅ Database tables created successfully")
    except Exception as e:
        print(f"❌ Error setting up database: {e}")
        print("Please make sure PostgreSQL is running and update the DATABASE_URL in .env")

def main():
    print("🚀 Setting up Café Fausse Backend...")
    
    # Install dependencies
    install_dependencies()
    
    # Create .env file
    create_env_file()
    
    # Setup database
    setup_database()
    
    print("\n🎉 Setup complete!")
    print("\nNext steps:")
    print("1. Update the DATABASE_URL in .env with your PostgreSQL credentials")
    print("2. Run: python app.py")
    print("3. The API will be available at http://localhost:5000")

if __name__ == "__main__":
    main() 