package com.hostel.repository;

import com.hostel.entity.HostelStudent;
import org.springframework.data.jpa.repository.JpaRepository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public interface HostelRepository extends JpaRepository<HostelStudent, Integer> {

    List<HostelStudent> findByPendingFeesGreaterThan(BigDecimal amount);

    List<HostelStudent> findByRoomNumber(String roomNumber);

    long countByRoomNumber(String roomNumber);          // students already in a room

    List<HostelStudent> findByAdmissionDateBetween(LocalDate start, LocalDate end);
}
