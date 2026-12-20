package com.taskmanagement.dto;

import com.taskmanagement.enums.TaskStatus;

import jakarta.validation.constraints.NotNull;

public class StatusUpdateRequest {

    @NotNull(message = "Task status is required")
    private TaskStatus status;


    public StatusUpdateRequest() {
    }


    public TaskStatus getStatus() {
        return status;
    }

    public void setStatus(TaskStatus status) {
        this.status = status;
    }
}