#!/usr/bin/env python3
"""
Start the Flask server for Café Fausse
"""

from app import app

if __name__ == "__main__":
    print("🚀 Starting Café Fausse Backend Server...")
    print("📍 API will be available at: http://localhost:5000")
    print("📋 Available endpoints:")
    print("   - POST /api/reserve")
    print("   - GET /api/reservations")
    print("")
    print("Press Ctrl+C to stop the server")
    print("=" * 50)
    
    app.run(debug=True, host='0.0.0.0', port=5000) 