package com.taskmanagement.service;

import java.util.List;

import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;

import org.springframework.stereotype.Service;

import org.springframework.transaction.annotation.Transactional;

import org.springframework.web.server.ResponseStatusException;

import com.taskmanagement.dto.TaskRequest;
import com.taskmanagement.dto.TaskResponse;

import com.taskmanagement.entity.Task;
import com.taskmanagement.entity.User;

import com.taskmanagement.enums.TaskPriority;
import com.taskmanagement.enums.TaskStatus;

import com.taskmanagement.repository.TaskRepository;
import com.taskmanagement.repository.UserRepository;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    private final UserRepository userRepository;


    public TaskService(
            TaskRepository taskRepository,
            UserRepository userRepository) {

        this.taskRepository = taskRepository;

        this.userRepository = userRepository;

    }


    // GET LOGGED-IN USER

    private User getUserByEmail(String email) {

        return userRepository.findByEmail(email)

                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                    )
                );

    }


    // CREATE TASK

    @Transactional
    public TaskResponse createTask(
            TaskRequest request,
            String email) {

        User user = getUserByEmail(email);

        Task task = new Task();

        task.setTitle(request.getTitle().trim());

        task.setDescription(request.getDescription());

        task.setStatus(
                request.getStatus() != null
                ? request.getStatus()
                : TaskStatus.PENDING
        );

        task.setPriority(
                request.getPriority() != null
                ? request.getPriority()
                : TaskPriority.MEDIUM
        );

        task.setDueDate(request.getDueDate());

        task.setUser(user);

        Task savedTask = taskRepository.save(task);

        return new TaskResponse(savedTask);

    }


    // GET ALL USER TASKS

    @Transactional(readOnly = true)
    public List<TaskResponse> getAllTasks(String email) {

        User user = getUserByEmail(email);

        return taskRepository
                .findAllByUser_IdOrderByCreatedAtDesc(user.getId())

                .stream()

                .map(TaskResponse::new)

                .collect(Collectors.toList());

    }


    // GET TASK BY ID

    @Transactional(readOnly = true)
    public TaskResponse getTaskById(
            Long taskId,
            String email) {

        User user = getUserByEmail(email);

        Task task = taskRepository
                .findByIdAndUser_Id(taskId, user.getId())

                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Task not found"
                    )
                );

        return new TaskResponse(task);

    }


    // UPDATE TASK

    @Transactional
    public TaskResponse updateTask(
            Long taskId,
            TaskRequest request,
            String email) {

        User user = getUserByEmail(email);

        Task task = taskRepository
                .findByIdAndUser_Id(taskId, user.getId())

                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Task not found"
                    )
                );

        task.setTitle(request.getTitle().trim());

        task.setDescription(request.getDescription());

        task.setStatus(
                request.getStatus() != null
                ? request.getStatus()
                : task.getStatus()
        );

        task.setPriority(
                request.getPriority() != null
                ? request.getPriority()
                : task.getPriority()
        );

        task.setDueDate(request.getDueDate());

        Task updatedTask = taskRepository.save(task);

        return new TaskResponse(updatedTask);

    }


    // UPDATE TASK STATUS

    @Transactional
    public TaskResponse updateTaskStatus(
            Long taskId,
            TaskStatus status,
            String email) {

        User user = getUserByEmail(email);

        Task task = taskRepository
                .findByIdAndUser_Id(taskId, user.getId())

                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Task not found"
                    )
                );

        task.setStatus(status);

        Task updatedTask = taskRepository.save(task);

        return new TaskResponse(updatedTask);

    }


    // DELETE TASK

    @Transactional
    public void deleteTask(
            Long taskId,
            String email) {

        User user = getUserByEmail(email);

        Task task = taskRepository
                .findByIdAndUser_Id(taskId, user.getId())

                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Task not found"
                    )
                );

        taskRepository.delete(task);

    }

}