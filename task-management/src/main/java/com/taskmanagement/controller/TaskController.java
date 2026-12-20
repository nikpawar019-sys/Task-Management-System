package com.taskmanagement.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;

import org.springframework.validation.annotation.Validated;

import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.taskmanagement.dto.TaskRequest;
import com.taskmanagement.dto.TaskResponse;
import com.taskmanagement.dto.StatusUpdateRequest;

import com.taskmanagement.service.TaskService;

@RestController
@RequestMapping("/api/tasks")
@Validated
@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {

    private final TaskService taskService;


    public TaskController(TaskService taskService) {

        this.taskService = taskService;

    }


    // CREATE TASK

    @PostMapping
    public ResponseEntity<TaskResponse> createTask(

            @Valid @RequestBody TaskRequest request,

            Authentication authentication) {

        TaskResponse response = taskService.createTask(
                request,
                authentication.getName()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);

    }


    // GET ALL TASKS

    @GetMapping
    public ResponseEntity<List<TaskResponse>> getAllTasks(

            Authentication authentication) {

        List<TaskResponse> tasks = taskService.getAllTasks(
                authentication.getName()
        );

        return ResponseEntity.ok(tasks);

    }


    // GET TASK BY ID

    @GetMapping("/{id}")
    public ResponseEntity<TaskResponse> getTaskById(

            @PathVariable Long id,

            Authentication authentication) {

        TaskResponse response = taskService.getTaskById(
                id,
                authentication.getName()
        );

        return ResponseEntity.ok(response);

    }


    // UPDATE TASK

    @PutMapping("/{id}")
    public ResponseEntity<TaskResponse> updateTask(

            @PathVariable Long id,

            @Valid @RequestBody TaskRequest request,

            Authentication authentication) {

        TaskResponse response = taskService.updateTask(
                id,
                request,
                authentication.getName()
        );

        return ResponseEntity.ok(response);

    }


    // UPDATE TASK STATUS

    @PatchMapping("/{id}/status")
    public ResponseEntity<TaskResponse> updateTaskStatus(

            @PathVariable Long id,

            @Valid @RequestBody StatusUpdateRequest request,

            Authentication authentication) {

        TaskResponse response = taskService.updateTaskStatus(
                id,
                request.getStatus(),
                authentication.getName()
        );

        return ResponseEntity.ok(response);

    }


    // DELETE TASK

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTask(

            @PathVariable Long id,

            Authentication authentication) {

        taskService.deleteTask(
                id,
                authentication.getName()
        );

        return ResponseEntity.ok("Task deleted successfully");

    }

}