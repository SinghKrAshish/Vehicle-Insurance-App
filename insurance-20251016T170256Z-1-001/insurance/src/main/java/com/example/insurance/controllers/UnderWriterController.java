package com.example.insurance.controllers;

import com.example.insurance.models.UnderWriter;
import com.example.insurance.services.UnderWriterService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/underwriters")
public class UnderWriterController {
    private final UnderWriterService service;

    public UnderWriterController(UnderWriterService service) {
        this.service = service;
    }

    @PostMapping
    public UnderWriter register(@RequestBody UnderWriter u) {
        return service.register(u);
    }

    @GetMapping
    public List<UnderWriter> all() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public UnderWriter getById(@PathVariable Integer id) {
        return service.findById(id);
    }

    @PutMapping("/{id}")
    public UnderWriter update(@PathVariable Integer id, @RequestBody UnderWriter u) {
        u.setUnderwriterId(id);
        return service.update(u);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }
}