package com.taskmanagement.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

import com.taskmanagement.enums.TaskPriority;
import com.taskmanagement.enums.TaskStatus;

import com.taskmanagement.entity.Task;

public class TaskResponse {

    private Long id;

    private String title;

    private String description;

    private TaskStatus status;

    private TaskPriority priority;

    private LocalDate dueDate;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;


    public TaskResponse() {
    }


    public TaskResponse(Task task) {

        this.id = task.getId();

        this.title = task.getTitle();

        this.description = task.getDescription();

        this.status = task.getStatus();

        this.priority = task.getPriority();

        this.dueDate = task.getDueDate();

        this.createdAt = task.getCreatedAt();

        this.updatedAt = task.getUpdatedAt();

    }


    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public TaskStatus getStatus() {
        return status;
    }

    public TaskPriority getPriority() {
        return priority;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}