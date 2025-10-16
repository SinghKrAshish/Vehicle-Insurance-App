package com.example.insurance.controllers;

import com.example.insurance.models.Vehicle;
import com.example.insurance.services.VehicleService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vehicles")
public class VehicleController {
    private final VehicleService service;

    public VehicleController(VehicleService service) {
        this.service = service;
    }

    @PostMapping
    public Vehicle register(@RequestBody Vehicle v) {
        return service.register(v);
    }

    @PostMapping("/{id}/renew")
    public Vehicle renew(@PathVariable Integer id) {
        return service.renewPolicy(id);
    }

    @GetMapping
    public List<Vehicle> all() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Vehicle getById(@PathVariable Integer id) {
        return service.findById(id);
    }

    @PutMapping("/{id}/type")
    public Vehicle updateType(@PathVariable Integer id, @RequestParam Vehicle.PolicyType type) {
        return service.updatePolicyType(id, type);
    }
}