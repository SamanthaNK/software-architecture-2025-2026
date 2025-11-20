# Software Architecture - First Semester
## Virtual Payment Platform

### Description
A virtual payment platform that processes virtual payments by providing virtual cards to users.

### Technology Stack
#### Backend
- **Runtime:** Node.js
- **Frramework:** Express.js
- **Database:** MongoDB
- **Authentication:** JSON Web Tokens (JWT)
- **Security:** bcryptjs for password hashing

#### Frontend
- React
- Tailwind CSS

#### Security
- Password Hashing: bcryptjs
- Authentication: JSON Web Tokens (JWT)

### Features
#### Authentication
- User registration with secure password hashing
- JWT-based authentication
- Token expiration (7 days)
- Login/logout functionality

#### User Management
- View all users (with pagination and filters)
- View single user profile
- Delete user accounts
- Role-based access (user/admin)

#### Transaction Management
- Create transactions
- View all transactions (with pagination and filters)
- View transactions for specific users
- Transaction status tracking
- Support for multiple transaction types (topup, payment, funding, refund)

### API Documentation
Full API documentation is available on Postman:
**[Full API Documentation (Postman)](https://documenter.getpostman.com/view/49640730/2sB3WyLGmD)**

### Project Structure

*TO BE DONE*

### Author
Samantha Ngong

**Note:** This is a development project for educational purposes.