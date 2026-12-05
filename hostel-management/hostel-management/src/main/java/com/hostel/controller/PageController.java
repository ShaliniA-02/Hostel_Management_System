package com.hostel.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/** Clean page URLs (the REST API stays under /api/v1/...). */
@Controller
public class PageController {

    // dashboard, add student, view students, reports menu
    @GetMapping({"/dashboard", "/add-student", "/students", "/reports"})
    public String app() {
        return "forward:/index.html";
    }

    // report result pages
    @GetMapping({"/reports/pending-fees", "/reports/room", "/reports/admissions"})
    public String results() {
        return "forward:/results.html";
    }
}
