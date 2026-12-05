# Hostel Management System (Spring Boot + MySQL + Bootstrap 5)

Frontend: `src/main/resources/static/` (index.html, css/style.css, js/app.js) - Bootstrap 5 + Vanilla JS (fetch).
Backend: Controller -> Service -> Spring Data JPA Repository -> MySQL (`hostel_db.HostelStudents`).

## Run
1. Set MySQL username/password in `src/main/resources/application.properties`
   (fixed total fee: `hostel.total-fees=50000`, Pending = Total - Paid is calculated in the service).
2. `mvn clean spring-boot:run`
3. Open http://localhost:8080   (Bootstrap loads from a CDN, so internet is needed)

## REST API  (base: /api/v1/hostel-students ; /api/v1/hostelstudents also works)
| Operation | Method & Path | Status |
|---|---|---|
| Add | POST /api/v1/hostel-students | 201 |
| List | GET /api/v1/hostel-students | 200 |
| Get by id | GET /api/v1/hostel-students/{id} | 200 / 404 |
| Update | PUT /api/v1/hostel-students/{id} | 200 (ID never changes) |
| Delete | DELETE /api/v1/hostel-students/{id} | 204 |
| Pending fees | GET /api/v1/hostel-students/reports/pending-fees?amount=1000 | 200 |
| Room | GET /api/v1/hostel-students/reports/room?roomNo=101 | 200 |
| Admissions | GET /api/v1/hostel-students/reports/admissions?start=2026-01-01&end=2026-12-31 | 200 |

Validation errors return 400 with `{"message": "..."}`.
- Next student ID (read from DB): GET /api/v1/hostel-students/next-id

- Rooms (drop-down with occupancy): GET /api/v1/hostel-students/rooms  -> A101-A105, B201-B205, C301-C305, D401-D405 (20 rooms), 3 students per room (hostel.rooms / hostel.room-capacity, optional)
