package com.edutech.healthcare_appointment_management_system.entity;

import javax.persistence.*;

@Entity
@DiscriminatorValue("RECEPTIONIST")
public class Receptionist extends User {

    private String department;
    private String employeeCode;

    public Receptionist() {
        this.setRole("RECEPTIONIST");
    }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getEmployeeCode() { return employeeCode; }
    public void setEmployeeCode(String employeeCode) { this.employeeCode = employeeCode; }
}