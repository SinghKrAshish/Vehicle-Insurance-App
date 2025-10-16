package com.example.insurance.controllers;

import com.example.insurance.models.Login;
import com.example.insurance.services.LoginService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/login")
public class LoginController {

    private final LoginService service;

    public LoginController(LoginService service) {
        this.service = service;
    }

    @PostMapping
    public Map<String, Object> login(@RequestBody Login loginPayload) {
        return service.validateLogin(loginPayload.getUsername(), loginPayload.getPassword());
    }
}