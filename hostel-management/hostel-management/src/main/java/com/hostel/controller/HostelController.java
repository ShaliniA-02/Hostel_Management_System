package com.hostel.controller;

import com.hostel.dto.HostelStudentDTO;
import com.hostel.dto.RoomStatusDTO;
import com.hostel.service.HostelService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping({"/api/v1/hostel-students", "/api/v1/hostelstudents"})
public class HostelController {

    private final HostelService service;

    public HostelController(HostelService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<HostelStudentDTO> add(@Valid @RequestBody HostelStudentDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.addStudent(dto));
    }

    @GetMapping
    public List<HostelStudentDTO> all() {
        return service.getAllStudents();
    }

    @GetMapping("/next-id")
    public Map<String, Integer> nextId() {
        return Map.of("nextId", service.getNextId());
    }

    @GetMapping("/rooms")
    public List<RoomStatusDTO> rooms() {
        return service.getRoomStatus();
    }

    @GetMapping("/total-fees")
    public Map<String, BigDecimal> totalFees() {
        return Map.of("totalFees", service.getTotalFees());
    }

    @GetMapping("/{id}")
    public HostelStudentDTO one(@PathVariable Integer id) {
        return service.getStudentById(id);
    }

    @PutMapping("/{id}")
    public HostelStudentDTO update(@PathVariable Integer id, @Valid @RequestBody HostelStudentDTO dto) {
        return service.updateStudent(id, dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteStudent(id);
        return ResponseEntity.noContent().build();
    }

    // ---------------- Reports ----------------

    @GetMapping({"/reports/pending-fees", "/reports/pendingfees"})
    public List<HostelStudentDTO> pending(@RequestParam(defaultValue = "0") BigDecimal amount) {
        return service.getPendingFeesGreaterThan(amount);
    }

    @GetMapping("/reports/room")
    public List<HostelStudentDTO> room(
            @RequestParam(required = false) String roomNo,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        return service.getByRoom(roomNo, start, end);
    }

    // same report, path style: /reports/room/101
    @GetMapping("/reports/room/{roomNo}")
    public List<HostelStudentDTO> roomByPath(@PathVariable String roomNo) {
        return service.getByRoom(roomNo);
    }

    @GetMapping("/reports/admissions")
    public List<HostelStudentDTO> admissions(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        return service.getByAdmissionBetween(start, end);
    }
}
