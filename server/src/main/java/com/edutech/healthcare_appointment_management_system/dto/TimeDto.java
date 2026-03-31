package com.edutech.healthcare_appointment_management_system.dto;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Date;

public class TimeDto {

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd HH:mm:ss")
    private Date time;

    @JsonCreator
    public TimeDto(@JsonProperty("time") Date time) {
        this.time = time;
    }

    public TimeDto() {}

    public Date getTime() { return time; }
    public void setTime(Date time) { this.time = time; }
}