package com.example.insurance.models;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "vehicle")
public class Vehicle {

    public Integer getPolicyId() {
        return policyId;
    }

    public void setPolicyId(Integer policyId) {
        this.policyId = policyId;
    }

    public String getVehicleNo() {
        return vehicleNo;
    }

    public void setVehicleNo(String vehicleNo) {
        this.vehicleNo = vehicleNo;
    }

    public VehicleType getVehicleType() {
        return vehicleType;
    }

    public void setVehicleType(VehicleType vehicleType) {
        this.vehicleType = vehicleType;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public Long getEngineNo() {
        return engineNo;
    }

    public void setEngineNo(Long engineNo) {
        this.engineNo = engineNo;
    }

    public Long getChasisNo() {
        return chasisNo;
    }

    public void setChasisNo(Long chasisNo) {
        this.chasisNo = chasisNo;
    }

    public String getPhoneNo() {
        return phoneNo;
    }

    public void setPhoneNo(String phoneNo) {
        this.phoneNo = phoneNo;
    }

    public PolicyType getPolicyType() {
        return policyType;
    }

    public void setPolicyType(PolicyType policyType) {
        this.policyType = policyType;
    }

    public LocalDate getFromDate() {
        return fromDate;
    }

    public void setFromDate(LocalDate fromDate) {
        this.fromDate = fromDate;
    }

    public LocalDate getToDate() {
        return toDate;
    }

    public void setToDate(LocalDate toDate) {
        this.toDate = toDate;
    }

    public Double getPremiumAmount() {
        return premiumAmount;
    }

    public void setPremiumAmount(Double premiumAmount) {
        this.premiumAmount = premiumAmount;
    }

    public Double getVehicleValue() {
        return vehicleValue;
    }

    public void setVehicleValue(Double vehicleValue) {
        this.vehicleValue = vehicleValue;
    }

    public UnderWriter getUnderWriter() {
        return underWriter;
    }

    public void setUnderWriter(UnderWriter underWriter) {
        this.underWriter = underWriter;
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer policyId;

    @Column(nullable = false, length = 10)
    private String vehicleNo;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private VehicleType vehicleType;

    @Column(nullable = false, length = 50)
    private String customerName;

    @Column(nullable = false)
    private Long engineNo;

    @Column(nullable = false)
    private Long chasisNo;

    @Column(nullable = false, length = 10)
    private String phoneNo;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private PolicyType policyType;

    @Column(nullable = false)
    private LocalDate fromDate;

    @Column(nullable = false)
    private LocalDate toDate;

    @Column(nullable = false)
    private Double premiumAmount;

    @Column(nullable = false)
    private Double vehicleValue;

    // Many vehicles can be registered by one underwriter
    @ManyToOne
    @JoinColumn(name = "underwriter_id", nullable = false)
    private UnderWriter underWriter;

    // Enums
    public enum VehicleType {
        TWO_WHEELER,
        FOUR_WHEELER
    }

    public enum PolicyType {
        FULL,
        THIRDPARTY
    }
}