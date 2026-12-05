# Hostel Management System

A web-based application developed using Spring Boot and MySQL to manage hostel student admissions, room allocation and fee details efficiently.

## Features

- Add new hostel student admissions.
- View all registered students.
- Update existing student details.
- Delete student records.
- Search student details by ID.
- Automatically generate student IDs.
- Allocate rooms based on room availability.
- Display room occupancy status.
- Prevent booking of already full rooms.
- Calculate pending hostel fees automatically.
- Filter students by pending fees.
- View students based on room number.
- Generate admission reports by date range.
- Validate student and admission details.
- Responsive user interface.

## Technologies Used

- Java 17
- Spring Boot 3.3.5
- Spring MVC
- Spring Data JPA
- MySQL
- HTML
- CSS
- JavaScript
- Bootstrap 5
- Maven

## Student Details

The system manages the following information:

- Student ID
- Student Name
- Room Number
- Admission Date
- Total Fees
- Fees Paid
- Pending Fees

## Validation Rules

- Student name is required and must contain only letters.
- Room number must be selected from the available rooms using the dropdown selection box.
- Admission date cannot be in the past.
- Fees paid cannot be negative.
- Fees paid cannot exceed the total hostel fees.
- Room allocation is allowed only for available hostel rooms.
- Each room has a maximum capacity of 3 students.
- Required student details must be provided.

## Database Setup

1. Install MySQL.
2. Create a database named `hostel_db`.
3. Configure your MySQL username and password in `application.properties`.
4. The application automatically creates and updates the required database table using Spring Data JPA.

## How to Run

1. Clone this repository.
2. Open the project in Eclipse IDE or IntelliJ IDEA.
3. Make sure Java 17 and MySQL are installed.
4. Start your MySQL server.
5. Configure the database credentials in `application.properties`.
6. Run the `HostelApplication.java` file.
7. Open your browser and visit:

`http://localhost:8080`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/hostel-students` | Add a student |
| GET | `/api/v1/hostel-students` | View all students |
| GET | `/api/v1/hostel-students/{id}` | Get student by ID |
| PUT | `/api/v1/hostel-students/{id}` | Update student |
| DELETE | `/api/v1/hostel-students/{id}` | Delete student |
| GET | `/api/v1/hostel-students/next-id` | Get next student ID |
| GET | `/api/v1/hostel-students/rooms` | View room availability |
| GET | `/api/v1/hostel-students/total-fees` | View total hostel fees |
| GET | `/api/v1/hostel-students/reports/pending-fees?amount=1000` | Filter pending fees |
| GET | `/api/v1/hostel-students/reports/room?roomNo=101` | Filter by room |
| GET | `/api/v1/hostel-students/reports/admissions?start=2026-01-01&end=2026-12-31` | Filter admissions by date |

**Note:** The API also supports `/api/v1/hostelstudents` as an alternate base path.

## Project Structure

- `controller` – Handles HTTP requests.
- `service` – Contains business logic.
- `repository` – Handles database operations.
- `entity` – Defines student database entities.
- `dto` – Transfers student and room information.
- `exception` – Handles application errors.
- `static` – Contains HTML, CSS and JavaScript files.

## Developed Using

Spring Boot, Java, MySQL and Web Technologies.
