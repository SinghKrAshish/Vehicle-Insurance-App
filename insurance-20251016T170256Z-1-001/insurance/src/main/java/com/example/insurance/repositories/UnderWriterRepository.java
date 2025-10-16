package com.example.insurance.repositories;

import com.example.insurance.models.UnderWriter;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UnderWriterRepository extends JpaRepository<UnderWriter, Integer> {
    // Already inherits findAll(), findById(), save(), deleteById() from JpaRepository
}