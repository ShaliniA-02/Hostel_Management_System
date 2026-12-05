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

## Live Demo

Deployed Website: https://your-hostel-management-url

# Screenshots

 ## Home Page
<img width="1920" height="1010" alt="sb1" src="https://github.com/user-attachments/assets/29ca58b2-9289-4bab-9e83-2396f92058e7" />

 # Adding Students
<img width="1771" height="935" alt="sb2" src="https://github.com/user-attachments/assets/17c1de89-45ce-473d-984c-253bfed01e23" />
<img width="1790" height="977" alt="sb3" src="https://github.com/user-attachments/assets/b96a9a2a-bc0f-406d-9e90-9c996a7d9ede" />

# View Students
<img width="1920" height="979" alt="sb4" src="https://github.com/user-attachments/assets/82133758-b640-4f42-a652-58a734f5ba5c" />
<img width="1783" height="1016" alt="sb5" src="https://github.com/user-attachments/assets/8349c100-1e07-4986-b3a8-d60c8e785aad" />

# Update
<img width="1782" height="954" alt="sb13" src="https://github.com/user-attachments/assets/d970e433-a1be-45ff-b4fe-275994052a23" />
<img width="1778" height="958" alt="sb14" src="https://github.com/user-attachments/assets/08ea631b-27e3-40bd-8d2c-84ff05bff899" />

# Delete
<img width="1774" height="947" alt="sb15" src="https://github.com/user-attachments/assets/4eeba9a7-7906-4d42-9d6f-6e8c021ac202" />
<img width="1781" height="946" alt="sb16" src="https://github.com/user-attachments/assets/1efb0ca5-c04f-4866-aa0d-60121a72de3f" />

# Report
<img width="1778" height="938" alt="sb6" src="https://github.com/user-attachments/assets/c651e46a-d7db-4684-9eb8-2c718d71831b" />
<img width="1880" height="1016" alt="sb7" src="https://github.com/user-attachments/assets/7a8475de-d114-4ab0-8c62-1dfdafed6f77" />
<img width="1822" height="934" alt="sb8" src="https://github.com/user-attachments/assets/aa69d599-b69d-4701-85bf-2f3969aa1349" />
<img width="1822" height="894" alt="sb9" src="https://github.com/user-attachments/assets/a98eca2b-4174-40cd-a22f-75cba6ad9718" />
<img width="1822" height="928" alt="sb10" src="https://github.com/user-attachments/assets/a48dddec-81d9-423a-a8ae-96f5835949b0" />
<img width="1920" height="1031" alt="sb11" src="https://github.com/user-attachments/assets/fca85eb9-2544-47bb-8fbc-367514b85ba6" />
<img width="1920" height="1014" alt="sb12" src="https://github.com/user-attachments/assets/88c904be-b179-452a-a14f-9ff0c79ed631" />
