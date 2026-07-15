# BookADoctor - Test Credentials

## Admin Logins

**Main Admin Account:**

- **Email:** `admin@gmail.com`
- **Password:** `Admin@123`
- **Access URL:** <http://localhost:5174> (Select "Admin" tab)

---

## Doctor Logins

All doctor accounts use the same password: `Doctor@123`

| Doctor Name | Email | Speciality |
| --- | --- | --- |
| Dr. Admin | <admin@example.com> | General Physician |
| Dr. Sarah Johnson | <sarah.johnson@example.com> | General Physician |
| Dr. Michael Smith | <michael.smith@example.com> | Dermatologist |
| Dr. Emily Davis | <emily.davis@example.com> | Gynecologist |
| Dr. Robert Wilson | <robert.wilson@example.com> | Neurologist |
| Dr. Lisa Anderson | <lisa.anderson@example.com> | Pediatricians |

**Access URL:** <http://localhost:5174> (Select "Doctor" tab)

---

## Patient/User Logins

You can create a new patient account on <http://localhost:5173> by:

1. Click "Create account"
2. Enter name, email, and password
3. The account will be created with at least 8-character password

Or create test accounts directly:

| Email | Password |
| --- | --- |
| <patient@test.com> | TestUser@123 |
| <john@example.com> | JohnDoe@123 |

---

## Application URLs

| Component | URL |
| --- | --- |
| **Frontend (Patient)** | <http://localhost:5173> |
| **Admin & Doctor Panel** | <http://localhost:5174> |
| **Backend API** | <http://localhost:4000> |

---

## Available Routes

### Patient Routes

- `/` - Home page
- `/doctors` - Browse all doctors
- `/appointment/[doctorId]` - Book appointment
- `/my-appointments` - View appointments
- `/my-profile` - User profile
- `/login` - Login/Register

### Admin Routes

- `/` - Dashboard
- `/appointments` - All appointments
- `/add-doctor` - Add new doctor
- `/doctors` - Doctor list
- `/login` - Admin login

### Doctor Routes

- `/` - Dashboard
- `/appointments` - My appointments
- `/profile` - Doctor profile
- `/login` - Doctor login
