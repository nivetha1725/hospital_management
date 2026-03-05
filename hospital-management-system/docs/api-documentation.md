# Hospital Management System - API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Authentication Endpoints

### POST /auth/register
Register a new user
```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "role": "admin|doctor|patient",
  "first_name": "string",
  "last_name": "string",
  "phone": "string"
}
```

### POST /auth/login
Login user
```json
{
  "username": "string",
  "password": "string"
}
```

## Patient Endpoints

### GET /patients/profile
Get patient profile (Patient only)

### PUT /patients/profile
Update patient profile (Patient only)
```json
{
  "date_of_birth": "YYYY-MM-DD",
  "gender": "male|female|other",
  "address": "string",
  "emergency_contact": "string",
  "blood_group": "string",
  "allergies": "string"
}
```

### GET /patients
Get all patients (Admin, Doctor only)

### GET /patients/:id
Get patient by ID (Admin, Doctor only)

## Doctor Endpoints

### GET /doctors/profile
Get doctor profile (Doctor only)

### PUT /doctors/profile
Update doctor profile (Doctor only)
```json
{
  "specialization": "string",
  "license_number": "string",
  "experience_years": "number",
  "consultation_fee": "number",
  "available_from": "HH:MM",
  "available_to": "HH:MM"
}
```

### GET /doctors
Get all doctors (All authenticated users)

### GET /doctors/:id
Get doctor by ID (All authenticated users)

## Appointment Endpoints

### POST /appointments
Book appointment (Patient only)
```json
{
  "doctor_id": "number",
  "appointment_date": "YYYY-MM-DD",
  "appointment_time": "HH:MM",
  "reason": "string"
}
```

### GET /appointments/patient
Get patient appointments (Patient only)

### GET /appointments/doctor
Get doctor appointments (Doctor only)

### PUT /appointments/:id
Update appointment status (Doctor, Admin only)
```json
{
  "status": "scheduled|completed|cancelled",
  "notes": "string"
}
```

### GET /appointments
Get all appointments (Admin only)

## Medical Record Endpoints

### POST /medical-records
Create medical record (Doctor only)
```json
{
  "patient_id": "number",
  "appointment_id": "number",
  "diagnosis": "string",
  "prescription": "string",
  "test_results": "string",
  "notes": "string"
}
```

### GET /medical-records/patient
Get patient medical history (Patient only)

### GET /medical-records/patient/:patient_id
Get patient medical history by ID (Doctor, Admin only)

### GET /medical-records/:id
Get medical record by ID (All authenticated users)

### PUT /medical-records/:id
Update medical record (Doctor only)

### GET /medical-records
Get all medical records (Admin only)

## Billing Endpoints

### POST /bills
Create bill (Admin, Doctor only)
```json
{
  "patient_id": "number",
  "appointment_id": "number",
  "items": [
    {
      "description": "string",
      "quantity": "number",
      "unit_price": "number"
    }
  ],
  "due_date": "YYYY-MM-DD"
}
```

### GET /bills/patient
Get patient bills (Patient only)

### GET /bills/:id
Get bill by ID (All authenticated users)

### GET /bills
Get all bills (Admin only)

### POST /bills/payment
Process payment (All authenticated users)
```json
{
  "bill_id": "number",
  "amount": "number",
  "payment_method": "cash|card|online|insurance",
  "transaction_id": "string"
}
```

## Response Format

### Success Response
```json
{
  "message": "Success message",
  "data": {}
}
```

### Error Response
```json
{
  "error": "Error message",
  "details": "Detailed error information"
}
```

## Status Codes
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error