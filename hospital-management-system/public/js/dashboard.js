document.addEventListener('DOMContentLoaded', function() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (!token) {
        window.location.href = '/login';
        return;
    }

    // Set user info
    document.getElementById('userInfo').textContent = `Welcome, ${user.first_name} ${user.last_name} (${user.role})`;

    // Setup navigation based on role
    setupNavigation(user.role);

    // Setup event listeners
    setupEventListeners();

    // Load initial data
    loadOverviewData();

    function setupNavigation(role) {
        const patientsNav = document.getElementById('patientsNav');
        const doctorsNav = document.getElementById('doctorsNav');
        const bookAppointmentBtn = document.getElementById('bookAppointmentBtn');

        if (role === 'admin') {
            patientsNav.style.display = 'block';
            doctorsNav.style.display = 'block';
        } else if (role === 'patient') {
            bookAppointmentBtn.style.display = 'block';
        }
    }

    function setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const section = this.dataset.section;
                showSection(section);
                
                // Update active nav
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            });
        });

        // Logout
        document.getElementById('logoutBtn').addEventListener('click', function() {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        });

        // Book appointment button
        const bookBtn = document.getElementById('bookAppointmentBtn');
        if (bookBtn) {
            bookBtn.addEventListener('click', function() {
                loadDoctorsForAppointment();
                document.getElementById('appointmentModal').style.display = 'block';
            });
        }

        // Modal close
        document.querySelector('.close').addEventListener('click', function() {
            document.getElementById('appointmentModal').style.display = 'none';
        });

        // Appointment form
        document.getElementById('appointmentForm').addEventListener('submit', handleAppointmentSubmit);
    }

    function showSection(sectionName) {
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionName).classList.add('active');

        // Load section data
        switch(sectionName) {
            case 'patients':
                loadPatients();
                break;
            case 'doctors':
                loadDoctors();
                break;
            case 'appointments':
                loadAppointments();
                break;
            case 'medical-records':
                loadMedicalRecords();
                break;
            case 'billing':
                loadBilling();
                break;
            case 'profile':
                loadProfile();
                break;
        }
    }

    async function apiCall(endpoint, options = {}) {
        const defaultOptions = {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        };

        const response = await fetch(endpoint, { ...defaultOptions, ...options });
        
        if (response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
            return;
        }

        return response.json();
    }

    async function loadOverviewData() {
        try {
            // This would typically load dashboard statistics
            // For now, we'll show placeholder data
            document.getElementById('totalPatients').textContent = '150';
            document.getElementById('totalDoctors').textContent = '25';
            document.getElementById('todayAppointments').textContent = '12';
            document.getElementById('pendingBills').textContent = '8';
        } catch (error) {
            console.error('Error loading overview data:', error);
        }
    }

    async function loadPatients() {
        try {
            const patients = await apiCall('/api/patients');
            const tbody = document.querySelector('#patientsTable tbody');
            tbody.innerHTML = '';

            patients.forEach(patient => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${patient.patient_id || 'N/A'}</td>
                    <td>${patient.first_name} ${patient.last_name}</td>
                    <td>${patient.email}</td>
                    <td>${patient.phone || 'N/A'}</td>
                    <td>
                        <button class="btn btn-primary" onclick="viewPatient(${patient.id})">View</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        } catch (error) {
            console.error('Error loading patients:', error);
        }
    }

    async function loadDoctors() {
        try {
            const doctors = await apiCall('/api/doctors');
            const tbody = document.querySelector('#doctorsTable tbody');
            tbody.innerHTML = '';

            doctors.forEach(doctor => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${doctor.doctor_id || 'N/A'}</td>
                    <td>${doctor.first_name} ${doctor.last_name}</td>
                    <td>${doctor.specialization || 'N/A'}</td>
                    <td>${doctor.experience_years || 'N/A'} years</td>
                    <td>$${doctor.consultation_fee || 'N/A'}</td>
                `;
                tbody.appendChild(row);
            });
        } catch (error) {
            console.error('Error loading doctors:', error);
        }
    }

    async function loadAppointments() {
        try {
            let endpoint = '/api/appointments';
            if (user.role === 'patient') {
                endpoint = '/api/appointments/patient';
            } else if (user.role === 'doctor') {
                endpoint = '/api/appointments/doctor';
            }

            const appointments = await apiCall(endpoint);
            const tbody = document.querySelector('#appointmentsTable tbody');
            tbody.innerHTML = '';

            appointments.forEach(appointment => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${appointment.appointment_id}</td>
                    <td>${appointment.patient_first_name} ${appointment.patient_last_name}</td>
                    <td>${appointment.doctor_first_name} ${appointment.doctor_last_name}</td>
                    <td>${appointment.appointment_date}</td>
                    <td>${appointment.appointment_time}</td>
                    <td><span class="status-${appointment.status}">${appointment.status}</span></td>
                    <td>
                        <button class="btn btn-primary" onclick="viewAppointment(${appointment.id})">View</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        } catch (error) {
            console.error('Error loading appointments:', error);
        }
    }

    async function loadMedicalRecords() {
        try {
            let endpoint = '/api/medical-records';
            if (user.role === 'patient') {
                endpoint = '/api/medical-records/patient';
            }

            const records = await apiCall(endpoint);
            const tbody = document.querySelector('#medicalRecordsTable tbody');
            tbody.innerHTML = '';

            records.forEach(record => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${record.record_id}</td>
                    <td>${record.patient_first_name} ${record.patient_last_name}</td>
                    <td>${record.doctor_first_name} ${record.doctor_last_name}</td>
                    <td>${record.record_date}</td>
                    <td>${record.diagnosis || 'N/A'}</td>
                    <td>
                        <button class="btn btn-primary" onclick="viewMedicalRecord(${record.id})">View</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        } catch (error) {
            console.error('Error loading medical records:', error);
        }
    }

    async function loadBilling() {
        try {
            let endpoint = '/api/bills';
            if (user.role === 'patient') {
                endpoint = '/api/bills/patient';
            }

            const bills = await apiCall(endpoint);
            const tbody = document.querySelector('#billingTable tbody');
            tbody.innerHTML = '';

            bills.forEach(bill => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${bill.bill_id}</td>
                    <td>${bill.first_name} ${bill.last_name}</td>
                    <td>$${bill.total_amount}</td>
                    <td><span class="status-${bill.status}">${bill.status}</span></td>
                    <td>${bill.bill_date}</td>
                    <td>
                        <button class="btn btn-primary" onclick="viewBill(${bill.id})">View</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        } catch (error) {
            console.error('Error loading billing:', error);
        }
    }

    async function loadProfile() {
        try {
            let endpoint = '';
            if (user.role === 'patient') {
                endpoint = '/api/patients/profile';
            } else if (user.role === 'doctor') {
                endpoint = '/api/doctors/profile';
            }

            if (endpoint) {
                const profile = await apiCall(endpoint);
                const profileContent = document.getElementById('profileContent');
                
                profileContent.innerHTML = `
                    <div class="profile-info">
                        <h3>Personal Information</h3>
                        <p><strong>Name:</strong> ${profile.first_name} ${profile.last_name}</p>
                        <p><strong>Email:</strong> ${profile.email}</p>
                        <p><strong>Phone:</strong> ${profile.phone || 'N/A'}</p>
                        ${user.role === 'patient' ? `
                            <p><strong>Patient ID:</strong> ${profile.patient_id || 'N/A'}</p>
                            <p><strong>Date of Birth:</strong> ${profile.date_of_birth || 'N/A'}</p>
                            <p><strong>Gender:</strong> ${profile.gender || 'N/A'}</p>
                            <p><strong>Blood Group:</strong> ${profile.blood_group || 'N/A'}</p>
                        ` : ''}
                        ${user.role === 'doctor' ? `
                            <p><strong>Doctor ID:</strong> ${profile.doctor_id || 'N/A'}</p>
                            <p><strong>Specialization:</strong> ${profile.specialization || 'N/A'}</p>
                            <p><strong>License Number:</strong> ${profile.license_number || 'N/A'}</p>
                            <p><strong>Experience:</strong> ${profile.experience_years || 'N/A'} years</p>
                            <p><strong>Consultation Fee:</strong> $${profile.consultation_fee || 'N/A'}</p>
                        ` : ''}
                    </div>
                `;
            }
        } catch (error) {
            console.error('Error loading profile:', error);
        }
    }

    async function loadDoctorsForAppointment() {
        try {
            const doctors = await apiCall('/api/doctors');
            const select = document.getElementById('doctorSelect');
            select.innerHTML = '<option value="">Select Doctor</option>';

            doctors.forEach(doctor => {
                const option = document.createElement('option');
                option.value = doctor.id;
                option.textContent = `${doctor.first_name} ${doctor.last_name} - ${doctor.specialization}`;
                select.appendChild(option);
            });
        } catch (error) {
            console.error('Error loading doctors:', error);
        }
    }

    async function handleAppointmentSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const appointmentData = Object.fromEntries(formData);

        try {
            const result = await apiCall('/api/appointments', {
                method: 'POST',
                body: JSON.stringify(appointmentData)
            });

            if (result.message) {
                alert('Appointment booked successfully!');
                document.getElementById('appointmentModal').style.display = 'none';
                e.target.reset();
                loadAppointments();
            } else {
                alert(result.error || 'Failed to book appointment');
            }
        } catch (error) {
            alert('Failed to book appointment. Please try again.');
        }
    }

    // Global functions for table actions
    window.viewPatient = function(id) {
        alert(`View patient details for ID: ${id}`);
    };

    window.viewAppointment = function(id) {
        alert(`View appointment details for ID: ${id}`);
    };

    window.viewMedicalRecord = function(id) {
        alert(`View medical record details for ID: ${id}`);
    };

    window.viewBill = function(id) {
        alert(`View bill details for ID: ${id}`);
    };
});