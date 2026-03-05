# Hospital Management System - UML Diagrams

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        PRESENTATION LAYER                        │
├─────────────────────────────────────────────────────────────────┤
│  Web Browser (HTML/CSS/JavaScript)                              │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐              │
│  │   Login     │ │  Dashboard  │ │   Reports   │              │
│  │   Pages     │ │    Pages    │ │    Pages    │              │
│  └─────────────┘ └─────────────┘ └─────────────┘              │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                        APPLICATION LAYER                         │
├─────────────────────────────────────────────────────────────────┤
│  Express.js Server                                              │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐              │
│  │    Auth     │ │   Patient   │ │   Doctor    │              │
│  │ Controller  │ │ Controller  │ │ Controller  │              │
│  └─────────────┘ └─────────────┘ └─────────────┘              │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐              │
│  │Appointment  │ │   Billing   │ │   Medical   │              │
│  │ Controller  │ │ Controller  │ │   Record    │              │
│  └─────────────┘ └─────────────┘ └─────────────┘              │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                         BUSINESS LAYER                          │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐              │
│  │    Auth     │ │ Validation  │ │    Rate     │              │
│  │ Middleware  │ │ Middleware  │ │  Limiting   │              │
│  └─────────────┘ └─────────────┘ └─────────────┘              │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                          DATA LAYER                             │
├─────────────────────────────────────────────────────────────────┤
│  MySQL Database                                                 │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐              │
│  │    Users    │ │  Patients   │ │   Doctors   │              │
│  │    Table    │ │    Table    │ │    Table    │              │
│  └─────────────┘ └─────────────┘ └─────────────┘              │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐              │
│  │Appointments │ │    Bills    │ │   Medical   │              │
│  │    Table    │ │    Table    │ │   Records   │              │
│  └─────────────┘ └─────────────┘ └─────────────┘              │
└─────────────────────────────────────────────────────────────────┘
```

## Use Case Diagram

```
                    Hospital Management System

    ┌─────────────┐                                    ┌─────────────┐
    │   Patient   │                                    │   Doctor    │
    └─────────────┘                                    └─────────────┘
           │                                                  │
           │                                                  │
           ▼                                                  ▼
    ┌─────────────┐    ┌─────────────────────────────┐    ┌─────────────┐
    │   Register  │    │                             │    │   Login     │
    │   Account   │    │                             │    │   System    │
    └─────────────┘    │                             │    └─────────────┘
           │           │        System Core          │           │
           ▼           │                             │           ▼
    ┌─────────────┐    │                             │    ┌─────────────┐
    │    Book     │    │                             │    │   Manage    │
    │Appointment  │    │                             │    │Appointments │
    └─────────────┘    │                             │    └─────────────┘
           │           │                             │           │
           ▼           │                             │           ▼
    ┌─────────────┐    │                             │    ┌─────────────┐
    │    View     │    │                             │    │   Create    │
    │   Medical   │    │                             │    │   Medical   │
    │   Records   │    │                             │    │   Records   │
    └─────────────┘    │                             │    └─────────────┘
           │           │                             │           │
           ▼           │                             │           ▼
    ┌─────────────┐    │                             │    ┌─────────────┐
    │    View     │    │                             │    │   Update    │
    │    Bills    │    │                             │    │   Profile   │
    └─────────────┘    └─────────────────────────────┘    └─────────────┘
           │                          │                           │
           ▼                          ▼                           ▼
    ┌─────────────┐           ┌─────────────┐           ┌─────────────┐
    │    Make     │           │    Admin    │           │   Generate  │
    │   Payment   │           │             │           │   Reports   │
    └─────────────┘           └─────────────┘           └─────────────┘
                                     │
                                     ▼
                              ┌─────────────┐
                              │   Manage    │
                              │    All      │
                              │   Users     │
                              └─────────────┘
                                     │
                                     ▼
                              ┌─────────────┐
                              │   System    │
                              │   Reports   │
                              └─────────────┘
```

## Class Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                            User                                 │
├─────────────────────────────────────────────────────────────────┤
│ - id: int                                                       │
│ - username: string                                              │
│ - email: string                                                 │
│ - password: string                                              │
│ - role: enum                                                    │
│ - firstName: string                                             │
│ - lastName: string                                              │
│ - phone: string                                                 │
├─────────────────────────────────────────────────────────────────┤
│ + register(): boolean                                           │
│ + login(): boolean                                              │
│ + updateProfile(): boolean                                      │
│ + validateCredentials(): boolean                                │
└─────────────────────────────────────────────────────────────────┘
                                │
                    ┌───────────┴───────────┐
                    │                       │
                    ▼                       ▼
┌─────────────────────────────┐   ┌─────────────────────────────┐
│          Patient            │   │          Doctor             │
├─────────────────────────────┤   ├─────────────────────────────┤
│ - patientId: string         │   │ - doctorId: string          │
│ - dateOfBirth: date         │   │ - specialization: string    │
│ - gender: enum              │   │ - licenseNumber: string     │
│ - address: string           │   │ - experienceYears: int      │
│ - emergencyContact: string  │   │ - consultationFee: decimal  │
│ - bloodGroup: string        │   │ - availableFrom: time       │
│ - allergies: string         │   │ - availableTo: time         │
├─────────────────────────────┤   ├─────────────────────────────┤
│ + bookAppointment(): bool   │   │ + manageAppointments(): bool│
│ + viewMedicalHistory(): []  │   │ + createMedicalRecord(): bool│
│ + viewBills(): []           │   │ + updateSchedule(): bool    │
│ + makePayment(): bool       │   │ + viewPatients(): []        │
└─────────────────────────────┘   └─────────────────────────────┘
                │                                   │
                │                                   │
                └─────────────┐         ┌───────────┘
                              │         │
                              ▼         ▼
                    ┌─────────────────────────────┐
                    │       Appointment           │
                    ├─────────────────────────────┤
                    │ - id: int                   │
                    │ - appointmentId: string     │
                    │ - patientId: int            │
                    │ - doctorId: int             │
                    │ - appointmentDate: date     │
                    │ - appointmentTime: time     │
                    │ - status: enum              │
                    │ - reason: string            │
                    │ - notes: string             │
                    ├─────────────────────────────┤
                    │ + schedule(): boolean       │
                    │ + cancel(): boolean         │
                    │ + complete(): boolean       │
                    │ + updateStatus(): boolean   │
                    └─────────────────────────────┘
                                │
                                ▼
                    ┌─────────────────────────────┐
                    │      MedicalRecord          │
                    ├─────────────────────────────┤
                    │ - id: int                   │
                    │ - recordId: string          │
                    │ - patientId: int            │
                    │ - doctorId: int             │
                    │ - appointmentId: int        │
                    │ - diagnosis: string         │
                    │ - prescription: string      │
                    │ - testResults: string       │
                    │ - notes: string             │
                    │ - recordDate: date          │
                    ├─────────────────────────────┤
                    │ + create(): boolean         │
                    │ + update(): boolean         │
                    │ + getHistory(): []          │
                    └─────────────────────────────┘

┌─────────────────────────────┐         ┌─────────────────────────────┐
│           Bill              │         │         Payment             │
├─────────────────────────────┤         ├─────────────────────────────┤
│ - id: int                   │         │ - id: int                   │
│ - billId: string            │         │ - paymentId: string         │
│ - patientId: int            │         │ - billId: int               │
│ - appointmentId: int        │         │ - amount: decimal           │
│ - totalAmount: decimal      │         │ - paymentMethod: enum       │
│ - paidAmount: decimal       │         │ - paymentDate: date         │
│ - status: enum              │         │ - transactionId: string     │
│ - billDate: date            │         ├─────────────────────────────┤
│ - dueDate: date             │         │ + process(): boolean        │
├─────────────────────────────┤         │ + validate(): boolean       │
│ + generate(): boolean       │◄────────┤ + getReceipt(): string      │
│ + addItem(): boolean        │         └─────────────────────────────┘
│ + calculateTotal(): decimal │
│ + updateStatus(): boolean   │
└─────────────────────────────┘
```

## Sequence Diagram - Patient Booking Appointment

```
Patient    Frontend    AuthController    AppointmentController    Database
  │           │              │                    │                 │
  │  Login    │              │                    │                 │
  ├──────────►│              │                    │                 │
  │           │   POST       │                    │                 │
  │           │  /login      │                    │                 │
  │           ├─────────────►│                    │                 │
  │           │              │   Validate         │                 │
  │           │              │   Credentials      │                 │
  │           │              ├───────────────────────────────────────►│
  │           │              │                    │    User Data    │
  │           │              │◄───────────────────────────────────────┤
  │           │   JWT Token  │                    │                 │
  │           │◄─────────────┤                    │                 │
  │  Token    │              │                    │                 │
  │◄──────────┤              │                    │                 │
  │           │              │                    │                 │
  │  Book     │              │                    │                 │
  │Appointment│              │                    │                 │
  ├──────────►│              │                    │                 │
  │           │   POST       │                    │                 │
  │           │/appointments │                    │                 │
  │           │ + JWT Token  │                    │                 │
  │           ├─────────────────────────────────────►│                 │
  │           │              │                    │   Validate      │
  │           │              │                    │   Token         │
  │           │              │                    │                 │
  │           │              │                    │   Check         │
  │           │              │                    │   Availability  │
  │           │              │                    ├────────────────►│
  │           │              │                    │   Available     │
  │           │              │                    │◄────────────────┤
  │           │              │                    │   Create        │
  │           │              │                    │   Appointment   │
  │           │              │                    ├────────────────►│
  │           │              │                    │   Success       │
  │           │              │                    │◄────────────────┤
  │           │   Success    │                    │                 │
  │           │   Response   │                    │                 │
  │           │◄─────────────────────────────────────┤                 │
  │ Confirmation│             │                    │                 │
  │◄──────────┤              │                    │                 │
```

## Activity Diagram - Patient Registration Process

```
                    ┌─────────────┐
                    │    Start    │
                    └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │   Access    │
                    │Registration │
                    │    Form     │
                    └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │    Fill     │
                    │  Personal   │
                    │ Information │
                    └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │   Submit    │
                    │    Form     │
                    └─────────────┘
                           │
                           ▼
                    ┌─────────────┐      No    ┌─────────────┐
                    │  Validate   │◄───────────┤   Show      │
                    │    Data     │            │   Error     │
                    └─────────────┘            │  Message    │
                           │ Yes               └─────────────┘
                           ▼                          ▲
                    ┌─────────────┐                  │
                    │   Check     │                  │
                    │  Username   │                  │
                    │   & Email   │                  │
                    │ Uniqueness  │                  │
                    └─────────────┘                  │
                           │                         │
                           ▼                         │
                    ┌─────────────┐      No          │
                    │   Unique?   │──────────────────┘
                    └─────────────┘
                           │ Yes
                           ▼
                    ┌─────────────┐
                    │    Hash     │
                    │  Password   │
                    └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │   Create    │
                    │    User     │
                    │   Record    │
                    └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │   Create    │
                    │   Patient   │
                    │   Profile   │
                    └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │    Send     │
                    │ Confirmation│
                    │   Message   │
                    └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │     End     │
                    └─────────────┘
```