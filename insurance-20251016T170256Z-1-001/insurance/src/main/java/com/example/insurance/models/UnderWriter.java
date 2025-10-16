package com.example.insurance.models;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "underwriter")
public class UnderWriter {

    public void setUnderwriterId(Integer underwriterId) {
        this.underwriterId = underwriterId;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setDob(LocalDate dob) {
        this.dob = dob;
    }

    public void setJoiningDate(LocalDate joiningDate) {
        this.joiningDate = joiningDate;
    }

    public void setLogin(Login login) {
        this.login = login;
    }

    public Integer getUnderwriterId() {
        return underwriterId;
    }

    public String getName() {
        return name;
    }

    public LocalDate getDob() {
        return dob;
    }

    public LocalDate getJoiningDate() {
        return joiningDate;
    }

    public Login getLogin() {
        return login;
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer underwriterId;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false)
    private LocalDate dob;

    @Column(nullable = false)
    private LocalDate joiningDate;

    // One-to-one relation with Login
    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "login_id", nullable = false, unique = true)
    private Login login;
}