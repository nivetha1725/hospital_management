# Hospital Management System

A comprehensive hospital management platform that handles patient records, appointments, billing, and medical reports with role-based access control.

## 🏥 Features

### Core Modules
- **User Management** - Authentication and role-based authorization
- **Patient Module** - Patient registration and profile management
- **Doctor Module** - Doctor profiles and availability management
- **Appointment Module** - Booking and scheduling system
- **Medical Records** - Patient medical history and reports
- **Billing Module** - Bill generation and payment processing

### Key Capabilities
- ✅ Secure JWT-based authentication
- ✅ Role-based access control (Admin, Doctor, Patient)
- ✅ RESTful API architecture
- ✅ Input validation and error handling
- ✅ Responsive web interface
- ✅ Rate limiting and security measures

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **Frontend**: HTML5, CSS3, JavaScript
- **Validation**: Joi
- **Security**: bcryptjs, express-rate-limit

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn package manager

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hospital-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env` file and update database credentials
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=hospital_management
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=24h
   ```

4. **Setup database**
   ```bash
   npm run setup-db
   ```

5. **Start the server**
   ```bash
   npm start
   ```

6. **Access the application**
   - Open browser and navigate to `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Patient Endpoints
- `GET /api/patients/profile` - Get patient profile
- `PUT /api/patients/profile` - Update patient profile
- `GET /api/patients` - Get all patients (Admin/Doctor)

### Doctor Endpoints
- `GET /api/doctors/profile` - Get doctor profile
- `PUT /api/doctors/profile` - Update doctor profile
- `GET /api/doctors` - Get all doctors

### Appointment Endpoints
- `POST /api/appointments` - Book appointment
- `GET /api/appointments/patient` - Get patient appointments
- `GET /api/appointments/doctor` - Get doctor appointments

### Medical Records Endpoints
- `POST /api/medical-records` - Create medical record
- `GET /api/medical-records/patient` - Get patient medical history

### Billing Endpoints
- `POST /api/bills` - Create bill
- `GET /api/bills/patient` - Get patient bills
- `POST /api/bills/payment` - Process payment

For detailed API documentation, see [docs/api-documentation.md](docs/api-documentation.md)

## 🗄️ Database Schema

The system uses a relational database with the following main entities:
- Users (base user information)
- Patients (patient-specific data)
- Doctors (doctor-specific data)
- Appointments (appointment scheduling)
- Medical Records (patient medical history)
- Bills & Payments (billing system)

For detailed schema information, see [docs/database-schema.md](docs/database-schema.md)

## 🏗️ System Architecture

The application follows a layered architecture:
- **Presentation Layer**: Web interface (HTML/CSS/JS)
- **Application Layer**: Express.js controllers and routes
- **Business Layer**: Authentication, validation, and business logic
- **Data Layer**: MySQL database

For UML diagrams and architecture details, see [docs/uml-diagrams.md](docs/uml-diagrams.md)

## 👥 User Roles & Permissions

### Admin
- Manage all users, patients, and doctors
- View all appointments and medical records
- Generate system reports
- Manage billing and payments

### Doctor
- Manage own profile and schedule
- View assigned appointments
- Create and update medical records
- View patient information

### Patient
- Manage own profile
- Book appointments with doctors
- View own medical history
- View and pay bills

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Role-based access control
- Input validation with Joi
- Rate limiting to prevent abuse
- SQL injection prevention
- XSS protection

## 🧪 Testing

Run the application in development mode:
```bash
npm run dev
```

## 📁 Project Structure

```
hospital-management-system/
├── config/
│   └── database.js          # Database configuration
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── patientController.js # Patient management
│   ├── doctorController.js  # Doctor management
│   ├── appointmentController.js
│   ├── billingController.js
│   └── medicalRecordController.js
├── middleware/
│   ├── auth.js             # Authentication middleware
│   └── validation.js       # Input validation
├── routes/
│   ├── authRoutes.js       # Authentication routes
│   ├── patientRoutes.js    # Patient routes
│   └── ...                 # Other route files
├── models/                 # Database models (if using ORM)
├── public/
│   ├── css/
│   └── js/
├── views/
│   ├── index.html
│   ├── login.html
│   └── dashboard.html
├── docs/
│   ├── api-documentation.md
│   ├── database-schema.md
│   └── uml-diagrams.md
├── scripts/
│   └── setup-database.js   # Database setup script
├── .env                    # Environment variables
├── server.js              # Main server file
└── package.json
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team

## 🔄 Version History

- **v1.0.0** - Initial release with core functionality
  - User authentication and authorization
  - Patient and doctor management
  - Appointment scheduling
  - Medical records management
  - Billing and payment system

---

**Hospital Management System** - Streamlining healthcare operations with modern technology.