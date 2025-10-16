package com.example.insurance.services;

import com.example.insurance.models.Login;
import com.example.insurance.repositories.LoginRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class LoginService {
    private final LoginRepository repo;

    public LoginService(LoginRepository repo) {
        this.repo = repo;
    }

    public Map<String, Object> validateLogin(String username, String password) {
        Map<String, Object> response = new HashMap<>();
        Login login = repo.findByUsername(username);

        if (login != null && login.getPassword().equals(password)) {
            response.put("status", true);
            response.put("role", login.getRole());
        } else {
            response.put("status", false);
            response.put("role", null);
        }

        return response;
    }

    public Login createLogin(Login login) {
        return repo.save(login);
    }
}