# Hospital Management System - Database Schema

## Entity Relationship Diagram

```
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│     USERS       │       │    PATIENTS     │       │    DOCTORS      │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ id (PK)         │◄──────┤ user_id (FK)    │       │ user_id (FK)    │──────►│
│ username        │       │ patient_id      │       │ doctor_id       │
│ email           │       │ date_of_birth   │       │ specialization  │
│ password        │       │ gender          │       │ license_number  │
│ role            │       │ address         │       │ experience_years│
│ first_name      │       │ emergency_contact│      │ consultation_fee│
│ last_name       │       │ blood_group     │       │ available_from  │
│ phone           │       │ allergies       │       │ available_to    │
│ created_at      │       │ created_at      │       │ created_at      │
│ updated_at      │       └─────────────────┘       └─────────────────┘
└─────────────────┘                │                         │
                                   │                         │
                                   ▼                         ▼
                          ┌─────────────────┐
                          │  APPOINTMENTS   │
                          ├─────────────────┤
                          │ id (PK)         │
                          │ appointment_id  │
                          │ patient_id (FK) │
                          │ doctor_id (FK)  │
                          │ appointment_date│
                          │ appointment_time│
                          │ status          │
                          │ reason          │
                          │ notes           │
                          │ created_at      │
                          └─────────────────┘
                                   │
                                   ▼
                          ┌─────────────────┐
                          │ MEDICAL_RECORDS │
                          ├─────────────────┤
                          │ id (PK)         │
                          │ record_id       │
                          │ patient_id (FK) │
                          │ doctor_id (FK)  │
                          │ appointment_id  │
                          │ diagnosis       │
                          │ prescription    │
                          │ test_results    │
                          │ notes           │
                          │ record_date     │
                          │ created_at      │
                          └─────────────────┘

┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│     BILLS       │       │   BILL_ITEMS    │       │    PAYMENTS     │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ id (PK)         │◄──────┤ bill_id (FK)    │       │ id (PK)         │
│ bill_id         │       │ description     │       │ payment_id      │
│ patient_id (FK) │       │ quantity        │       │ bill_id (FK)    │──────►│
│ appointment_id  │       │ unit_price      │       │ amount          │
│ total_amount    │       │ total_price     │       │ payment_method  │
│ paid_amount     │       └─────────────────┘       │ payment_date    │
│ status          │                                 │ transaction_id  │
│ bill_date       │                                 │ created_at      │
│ due_date        │                                 └─────────────────┘
│ created_at      │
└─────────────────┘
```

## Table Definitions

### USERS
Primary table for all system users (patients, doctors, admins)
- **id**: Primary key, auto-increment
- **username**: Unique username for login
- **email**: Unique email address
- **password**: Hashed password
- **role**: User role (admin, doctor, patient)
- **first_name**: User's first name
- **last_name**: User's last name
- **phone**: Contact phone number
- **created_at**: Record creation timestamp
- **updated_at**: Record update timestamp

### PATIENTS
Extended information for patient users
- **id**: Primary key, auto-increment
- **user_id**: Foreign key to users table
- **patient_id**: Unique patient identifier
- **date_of_birth**: Patient's birth date
- **gender**: Patient's gender
- **address**: Patient's address
- **emergency_contact**: Emergency contact number
- **blood_group**: Patient's blood group
- **allergies**: Known allergies
- **created_at**: Record creation timestamp

### DOCTORS
Extended information for doctor users
- **id**: Primary key, auto-increment
- **user_id**: Foreign key to users table
- **doctor_id**: Unique doctor identifier
- **specialization**: Medical specialization
- **license_number**: Medical license number
- **experience_years**: Years of experience
- **consultation_fee**: Consultation fee amount
- **available_from**: Available time start
- **available_to**: Available time end
- **created_at**: Record creation timestamp

### APPOINTMENTS
Appointment scheduling information
- **id**: Primary key, auto-increment
- **appointment_id**: Unique appointment identifier
- **patient_id**: Foreign key to patients table
- **doctor_id**: Foreign key to doctors table
- **appointment_date**: Appointment date
- **appointment_time**: Appointment time
- **status**: Appointment status (scheduled, completed, cancelled)
- **reason**: Reason for appointment
- **notes**: Additional notes
- **created_at**: Record creation timestamp

### MEDICAL_RECORDS
Patient medical history and records
- **id**: Primary key, auto-increment
- **record_id**: Unique record identifier
- **patient_id**: Foreign key to patients table
- **doctor_id**: Foreign key to doctors table
- **appointment_id**: Foreign key to appointments table
- **diagnosis**: Medical diagnosis
- **prescription**: Prescribed medications
- **test_results**: Laboratory test results
- **notes**: Additional medical notes
- **record_date**: Date of medical record
- **created_at**: Record creation timestamp

### BILLS
Billing information for services
- **id**: Primary key, auto-increment
- **bill_id**: Unique bill identifier
- **patient_id**: Foreign key to patients table
- **appointment_id**: Foreign key to appointments table
- **total_amount**: Total bill amount
- **paid_amount**: Amount paid (calculated from payments)
- **status**: Bill status (pending, paid, partial)
- **bill_date**: Bill generation date
- **due_date**: Payment due date
- **created_at**: Record creation timestamp

### BILL_ITEMS
Individual items in a bill
- **id**: Primary key, auto-increment
- **bill_id**: Foreign key to bills table
- **description**: Item description
- **quantity**: Item quantity
- **unit_price**: Price per unit
- **total_price**: Total price for item

### PAYMENTS
Payment transactions
- **id**: Primary key, auto-increment
- **payment_id**: Unique payment identifier
- **bill_id**: Foreign key to bills table
- **amount**: Payment amount
- **payment_method**: Payment method (cash, card, online, insurance)
- **payment_date**: Payment date
- **transaction_id**: External transaction reference
- **created_at**: Record creation timestamp

## Relationships

1. **Users → Patients**: One-to-One (user_id)
2. **Users → Doctors**: One-to-One (user_id)
3. **Patients → Appointments**: One-to-Many (patient_id)
4. **Doctors → Appointments**: One-to-Many (doctor_id)
5. **Patients → Medical Records**: One-to-Many (patient_id)
6. **Doctors → Medical Records**: One-to-Many (doctor_id)
7. **Appointments → Medical Records**: One-to-One (appointment_id)
8. **Patients → Bills**: One-to-Many (patient_id)
9. **Appointments → Bills**: One-to-One (appointment_id)
10. **Bills → Bill Items**: One-to-Many (bill_id)
11. **Bills → Payments**: One-to-Many (bill_id)

## Indexes

### Primary Indexes
- All tables have primary key indexes on `id` field

### Unique Indexes
- users: username, email
- patients: user_id, patient_id
- doctors: user_id, doctor_id
- appointments: appointment_id
- medical_records: record_id
- bills: bill_id
- payments: payment_id

### Foreign Key Indexes
- patients: user_id
- doctors: user_id
- appointments: patient_id, doctor_id
- medical_records: patient_id, doctor_id, appointment_id
- bills: patient_id, appointment_id
- bill_items: bill_id
- payments: bill_id