package com.example.insurance.services;

import com.example.insurance.models.UnderWriter;
import com.example.insurance.repositories.UnderWriterRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UnderWriterService {
    private final UnderWriterRepository repo;

    public UnderWriterService(UnderWriterRepository repo) {
        this.repo = repo;
    }

    public UnderWriter register(UnderWriter u) {
        return repo.save(u);
    }

    public List<UnderWriter> findAll() {
        return repo.findAll();
    }

    public UnderWriter findById(Integer id) {
        return repo.findById(id).orElse(null);
    }

    public UnderWriter update(UnderWriter u) {
        return repo.save(u);
    }

    public void delete(Integer id) {
        repo.deleteById(id);
    }
}