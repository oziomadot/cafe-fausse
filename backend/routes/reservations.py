from flask import Blueprint, request, jsonify
from models import db, Customer, Reservation
import random
from datetime import datetime
import re

reservation_bp = Blueprint('reservation_bp', __name__)

@reservation_bp.route('/api/reserve', methods=['POST'])
def reserve_table():
    try:
        data = request.get_json()

        newsletter = bool(data.get('newsletter'))
        
        # Validate required fields
        required_fields = ['name', 'email', 'time_slot', 'guests']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'status': 'error', 'message': f'{field} is required'}), 400
        
        name = data['name'].strip()
        email = data['email'].strip().lower()
        phone = data.get('phone', '').strip()
        time_slot = data['time_slot']
        guests = int(data['guests'])
        
        # Validate email format
        email_pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        if not re.match(email_pattern, email):
            return jsonify({'status': 'error', 'message': 'Invalid email format'}), 400
        
        # Validate guests number
        if guests < 1 or guests > 10:
            return jsonify({'status': 'error', 'message': 'Number of guests must be between 1 and 10'}), 400
        
        # Validate time slot format and future date
        try:
            reservation_time = datetime.fromisoformat(time_slot.replace('Z', '+00:00'))
            if reservation_time < datetime.now():
                return jsonify({'status': 'error', 'message': 'Reservation time must be in the future'}), 400
        except ValueError:
            return jsonify({'status': 'error', 'message': 'Invalid time format'}), 400
        
        # Check availability (max 30 reservations per time slot)
        existing = Reservation.query.filter_by(time_slot=time_slot).count()
        if existing >= 30:
            return jsonify({'status': 'error', 'message': 'This time slot is fully booked'}), 400
        
        # Check if customer already has a reservation for this time
        customer = Customer.query.filter_by(email=email).first()
        if customer:
            existing_reservation = Reservation.query.filter_by(
                customer_id=customer.id, 
                time_slot=time_slot
            ).first()
            if existing_reservation:
                return jsonify({'status': 'error', 'message': 'You already have a reservation for this time'}), 400
        
        # Create or update customer
        if not customer:
            customer = Customer(name=name, email=email, phone=phone, newsletter=newsletter)
            db.session.add(customer)
        else:
            # Update customer info if provided
            customer.name = name
            if phone:
                customer.phone = phone
            if newsletter:
                customer.newsletter = newsletter
        
        db.session.commit()
        
        # Assign table number (simple random assignment)
        table_number = random.randint(1, 30)
        reservation = Reservation(
            customer_id=customer.id, 
            time_slot=time_slot, 
            table_number=table_number
        )
        db.session.add(reservation)
        db.session.commit()
        
        return jsonify({
            'status': 'success', 
            'message': 'Reservation confirmed!', 
            'table': table_number,
            'reservation_time': time_slot
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'status': 'error', 'message': 'An error occurred while processing your reservation'}), 500

@reservation_bp.route('/api/reservations', methods=['GET'])
def get_reservations():
    """Get all reservations (for admin purposes)"""
    try:
        reservations = Reservation.query.all()
        reservation_list = []
        for res in reservations:
            customer = Customer.query.get(res.customer_id)
            reservation_list.append({
                'id': res.id,
                'customer_name': customer.name,
                'customer_email': customer.email,
                'time_slot': res.time_slot,
                'table_number': res.table_number
            })
        return jsonify({'status': 'success', 'reservations': reservation_list})
    except Exception as e:
        return jsonify({'status': 'error', 'message': 'Failed to fetch reservations'}), 500
 