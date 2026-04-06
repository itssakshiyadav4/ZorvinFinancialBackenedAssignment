# Finance Data Processing and Access Control Backend

A comprehensive Node.js backend application for managing financial records with role-based access control, built for internship evaluation.

## 🚀 Features

- **User Management**: Complete user lifecycle with role-based permissions
- **Financial Records**: CRUD operations with filtering, pagination, and soft delete
- **Dashboard Analytics**: Real-time financial insights and reporting
- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access Control**: ADMIN, ANALYST, and VIEWER roles with granular permissions
- **API Documentation**: Complete Swagger/OpenAPI documentation
- **Comprehensive Testing**: Full test coverage with Jest and Supertest
- **Input Validation**: Robust validation using express-validator
- **Security**: Helmet for security headers, CORS support
- **Database**: SQLite with Prisma ORM for data persistence

## 🏗️ Architecture

### Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: SQLite with Prisma ORM
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **Security**: Helmet, CORS
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest, Supertest

### Project Structure

```
├── config/
│   └── database.js          # Prisma client configuration
├── controllers/
│   ├── authController.js    # Authentication endpoints
│   ├── userController.js    # User management
│   ├── recordController.js  # Financial records
│   └── dashboardController.js # Analytics dashboard
├── middleware/
│   ├── auth.js             # JWT authentication & authorization
│   └── errorHandler.js     # Global error handling
├── routes/
│   ├── auth.js             # Authentication routes
│   ├── users.js            # User management routes
│   ├── records.js          # Financial records routes
│   └── dashboard.js        # Dashboard routes
├── services/
│   ├── userService.js      # User business logic
│   └── recordService.js    # Record business logic
├── tests/
│   ├── auth.test.js        # Authentication tests
│   ├── users.test.js       # User management tests
│   ├── records.test.js     # Financial records tests
│   ├── dashboard.test.js   # Dashboard tests
│   ├── health.test.js      # Health check tests
│   └── setup.js            # Test data setup
├── utils/
│   └── auth.js             # Authentication utilities
├── prisma/
│   ├── schema.prisma       # Database schema
│   ├── seed.js            # Database seeding
│   └── migrations/        # Database migrations
├── index.js               # Application entry point
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## 📋 API Endpoints

### Authentication
| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | User login | Public |

### User Management
| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| GET | `/api/users` | Get all users | ADMIN |
| POST | `/api/users` | Create user | ADMIN |
| GET | `/api/users/:id` | Get user by ID | ADMIN |
| PUT | `/api/users/:id` | Update user | ADMIN |
| DELETE | `/api/users/:id` | Delete user | ADMIN |

### Financial Records
| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| GET | `/api/records` | Get records with filtering/pagination | ADMIN, ANALYST |
| POST | `/api/records` | Create record | ADMIN |
| GET | `/api/records/:id` | Get record by ID | ADMIN, ANALYST |
| PUT | `/api/records/:id` | Update record | ADMIN |
| DELETE | `/api/records/:id` | Soft delete record | ADMIN |

### Dashboard Analytics
| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| GET | `/api/dashboard/summary` | Financial summary | ADMIN, ANALYST, VIEWER |
| GET | `/api/dashboard/category-totals` | Category-wise totals | ADMIN, ANALYST |
| GET | `/api/dashboard/monthly-totals` | Monthly totals | ADMIN, ANALYST |
| GET | `/api/dashboard/recent` | Recent transactions | ADMIN, ANALYST |

### Health Check
| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| GET | `/health` | Application health check | Public |

## 🔐 User Roles & Permissions

### ADMIN
- Full access to all endpoints
- User management (CRUD)
- Financial records (CRUD)
- All dashboard analytics

### ANALYST
- Read financial records with filtering
- All dashboard analytics
- No user management
- No record creation/modification

### VIEWER
- Basic dashboard summary only
- No record access
- No user management

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd zorvyn-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="your-super-secret-jwt-key-here"
   PORT=3000
   ```

4. **Database Setup**
   ```bash
   # Generate Prisma client
   npm run prisma:generate

   # Run database migrations
   npm run prisma:migrate

   # Seed the database (optional)
   npm run prisma:seed
   ```

5. **Start the Application**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:3000`

## 📚 API Documentation

Complete API documentation is available via Swagger UI at:
```
http://localhost:3000/api-docs
```

The documentation includes:
- Interactive API testing
- Request/response examples
- Authentication instructions
- Schema definitions

## 🧪 Testing

Run the comprehensive test suite:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm run test:coverage
```

### Test Coverage
- Authentication endpoints
- User management
- Financial records CRUD
- Dashboard analytics
- Input validation
- Authorization middleware
- Error handling

## 🔍 Usage Examples

### Authentication

**Register a new user:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "ANALYST"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Financial Records

**Create a record (ADMIN only):**
```bash
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "amount": 2500.00,
    "type": "INCOME",
    "category": "Salary",
    "date": "2024-01-15",
    "notes": "Monthly salary"
  }'
```

**Get records with filtering:**
```bash
curl "http://localhost:3000/api/records?type=INCOME&page=1&limit=10" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Dashboard Analytics

**Get financial summary:**
```bash
curl http://localhost:3000/api/dashboard/summary \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for secure password storage
- **Input Validation**: Comprehensive validation using express-validator
- **Security Headers**: Helmet for security headers
- **CORS Support**: Configurable cross-origin resource sharing
- **Role-Based Access Control**: Granular permissions system

## 🗄️ Database Schema

### User Model
```prisma
model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  password  String
  role      String   @default("VIEWER")
  status    String   @default("ACTIVE")
  createdAt DateTime @default(now())

  records   FinancialRecord[]
}
```

### FinancialRecord Model
```prisma
model FinancialRecord {
  id        Int        @id @default(autoincrement())
  amount    Float
  type      String
  category  String
  date      DateTime
  notes     String?
  createdBy Int
  createdAt DateTime   @default(now())
  deletedAt DateTime?

  user      User       @relation(fields: [createdBy], references: [id])
}
```

## 📊 Dashboard Features

- **Financial Summary**: Total income, expenses, and net balance
- **Category Totals**: Breakdown by expense/income categories
- **Monthly Totals**: Time-series data for financial trends
- **Recent Transactions**: Latest financial activities

## 🚀 Deployment

### Environment Variables
```env
DATABASE_URL="file:./dev.db"  # SQLite for development
JWT_SECRET="your-production-secret"
PORT=3000
NODE_ENV="production"
```

### Production Considerations
- Use PostgreSQL or MySQL for production database
- Set strong JWT secrets
- Configure proper CORS origins
- Enable HTTPS
- Set up proper logging
- Configure rate limiting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Ensure all tests pass
6. Submit a pull request

## 📝 License

This project is licensed under the ISC License.

## 📞 Support

For questions or issues, please create an issue in the repository.

---

**Built with ❤️ for internship evaluation**