# Job Portal Backend API

A comprehensive Spring Boot REST API for a job portal application with role-based authentication and authorization.

## Features

- **Multi-role Authentication**: Candidate, Employer, and Admin roles
- **JWT Security**: Secure token-based authentication
- **Job Management**: CRUD operations for job postings
- **Application System**: Apply for jobs and track applications
- **Admin Dashboard**: Monitor users, jobs, and applications
- **MySQL Database**: Persistent data storage with JPA/Hibernate
- **RESTful APIs**: Well-structured REST endpoints
- **Input Validation**: Comprehensive request validation
- **CORS Support**: Cross-origin resource sharing enabled

## Tech Stack

- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Security 6**
- **Spring Data JPA**
- **MySQL 8.0**
- **JWT (JSON Web Tokens)**
- **Maven**

## Database Setup

1. Create a MySQL database named `jobportal`
2. Update `application.yml` with your database credentials:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/jobportal
    username: your_username
    password: your_password
```

## Environment Variables

For production deployment (e.g., Render), set these environment variables:

- `DATABASE_URL`: MySQL connection string
- `DATABASE_USERNAME`: Database username
- `DATABASE_PASSWORD`: Database password
- `JWT_SECRET`: Secret key for JWT token signing
- `PORT`: Server port (default: 8080)

## Running the Application

### Local Development

```bash
# Clone the repository
git clone <repository-url>
cd job-portal-backend

# Run with Maven
mvn spring-boot:run

# Or build and run JAR
mvn clean package
java -jar target/job-portal-backend-0.0.1-SNAPSHOT.jar
```

### Docker (Optional)

```dockerfile
FROM openjdk:17-jdk-slim
COPY target/job-portal-backend-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app.jar"]
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user info

### Jobs (Public)
- `GET /api/jobs/public` - Get active jobs (paginated)
- `GET /api/jobs/public/{id}` - Get job by ID
- `GET /api/jobs/public/search` - Search jobs
- `GET /api/jobs/public/filter` - Filter jobs

### Jobs (Employer)
- `POST /api/jobs/employer` - Create job
- `GET /api/jobs/employer/my-jobs` - Get employer's jobs
- `PUT /api/jobs/employer/{id}` - Update job
- `DELETE /api/jobs/employer/{id}` - Delete job

### Applications (Candidate)
- `POST /api/applications/candidate/apply` - Apply for job
- `GET /api/applications/candidate/my-applications` - Get applications
- `DELETE /api/applications/candidate/{id}` - Withdraw application

### Applications (Employer)
- `GET /api/applications/employer/received` - Get received applications
- `GET /api/applications/employer/job/{jobId}` - Get applications for job
- `PUT /api/applications/employer/{id}/status` - Update application status

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile

### Admin Endpoints
- `GET /api/users/admin/all` - Get all users
- `GET /api/jobs/admin/all` - Get all jobs
- `GET /api/applications/admin/all` - Get all applications
- `GET /api/users/admin/stats` - Get user statistics
- `GET /api/jobs/admin/stats` - Get job statistics
- `GET /api/applications/admin/stats` - Get application statistics

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Sample Requests

### Register User
```json
POST /api/auth/register
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "CANDIDATE",
  "phone": "+1234567890",
  "skills": "Java, Spring Boot, React",
  "experienceYears": 3,
  "location": "New York, NY"
}
```

### Create Job
```json
POST /api/jobs/employer
{
  "title": "Senior Java Developer",
  "description": "We are looking for an experienced Java developer...",
  "requirements": "Java, Spring Boot, MySQL, 5+ years experience",
  "location": "San Francisco, CA",
  "jobType": "FULL_TIME",
  "experienceLevel": "SENIOR",
  "salaryMin": 120000,
  "salaryMax": 180000,
  "salaryCurrency": "USD"
}
```

### Apply for Job
```json
POST /api/applications/candidate/apply?jobId=1
{
  "coverLetter": "I am very interested in this position..."
}
```

## Deployment

### Render Deployment

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `mvn clean package`
4. Set start command: `java -jar target/job-portal-backend-0.0.1-SNAPSHOT.jar`
5. Add environment variables:
   - `DATABASE_URL`
   - `DATABASE_USERNAME`
   - `DATABASE_PASSWORD`
   - `JWT_SECRET`

### Database Migration

The application uses Hibernate's `ddl-auto: update` which automatically creates/updates tables. For production, consider using Flyway or Liquibase for database migrations.

## Security Features

- **Password Encryption**: BCrypt password hashing
- **JWT Authentication**: Stateless token-based auth
- **Role-based Authorization**: Different access levels
- **CORS Configuration**: Cross-origin support
- **Input Validation**: Request validation with Bean Validation

## Error Handling

The API returns appropriate HTTP status codes and error messages:

- `200 OK` - Success
- `400 Bad Request` - Invalid input
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.