package com.hostel.dto;

/** One room with how many students live in it, e.g. A101 (1/3). */
public record RoomStatusDTO(String roomNumber, int occupied, int capacity, boolean full) { }
