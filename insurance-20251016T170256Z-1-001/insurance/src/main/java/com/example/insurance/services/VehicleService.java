package com.example.insurance.services;

import com.example.insurance.models.Vehicle;
import com.example.insurance.repositories.VehicleRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class VehicleService {
    private final VehicleRepository repo;

    public VehicleService(VehicleRepository repo) {
        this.repo = repo;
    }

    public Vehicle register(Vehicle v) {
        return repo.save(v);
    }

//    public Vehicle renewPolicy(Integer policyId) {
//        Vehicle old = repo.findById(policyId).orElse(null);
//        if (old == null) return null;
//
//        Vehicle renewal = new Vehicle();
//        renewal.setVehicleNo(old.getVehicleNo());
//        renewal.setVehicleType(old.getVehicleType());
//        renewal.setCustomerName(old.getCustomerName());
//        renewal.setEngineNo(old.getEngineNo());
//        renewal.setChasisNo(old.getChasisNo());
//        renewal.setPhoneNo(old.getPhoneNo());
//        renewal.setPolicyType(old.getPolicyType());
//        renewal.setVehicleValue(old.getVehicleValue());
//        renewal.setUnderWriter(old.getUnderWriter());
//
//        // logic for new dates
//        LocalDate now = LocalDate.now();
//        if (now.isAfter(old.getToDate())) {
//            renewal.setFromDate(now);
//        } else {
//            renewal.setFromDate(old.getToDate().plusDays(1));
//        }
//        renewal.setToDate(renewal.getFromDate().plusYears(1));
//
//        // Premium calculation (simplified)
//        double premium = (old.getVehicleValue() * 0.05);
//        premium -= (premium * 0.05);
//        renewal.setPremiumAmount(premium);
//
//        return repo.save(renewal);
//    }


    public Vehicle renewPolicy(Integer policyId) {
        Vehicle old = repo.findById(policyId).orElse(null);
        if (old == null) return null;

        // logic for new dates
        LocalDate now = LocalDate.now();
        if (now.isAfter(old.getToDate())) {
            old.setFromDate(now);
        } else {
            old.setFromDate(old.getToDate().plusDays(1));
        }
        old.setToDate(old.getFromDate().plusYears(1));

        // Premium calculation (simplified)
        double premium = (old.getVehicleValue() * 0.05);
        premium -= (premium * 0.05);
        old.setPremiumAmount(premium);

        return repo.save(old);
    }


    public List<Vehicle> findAll() {
        return repo.findAll();
    }

    public Vehicle findById(Integer id) {
        return repo.findById(id).orElse(null);
    }

    public Vehicle updatePolicyType(Integer policyId, Vehicle.PolicyType type) {
        Vehicle v = repo.findById(policyId).orElse(null);
        if (v != null) {
            v.setPolicyType(type);
            return repo.save(v);
        }
        return null;
    }
}