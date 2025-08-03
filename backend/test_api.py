import requests
import json
from datetime import datetime, timedelta

def test_reservation_api():
    url = "http://localhost:5000/api/reserve"
    
    # Use a future date (tomorrow)
    tomorrow = datetime.now() + timedelta(days=1)
    future_time = tomorrow.strftime("%Y-%m-%dT19:00:00")
    
    data = {
        "name": "Test User",
        "email": "test@example.com",
        "phone": "(555) 123-4567",
        "time_slot": future_time,
        "guests": 2
    }
    
    try:
        response = requests.post(url, json=data)
        print(f"Status Code: {response.status_code}")
        print(f"Response Headers: {dict(response.headers)}")
        print(f"Response Body: {response.text}")
        
        if response.status_code == 200:
            print("✅ API call successful!")
        else:
            print("❌ API call failed!")
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_reservation_api() 