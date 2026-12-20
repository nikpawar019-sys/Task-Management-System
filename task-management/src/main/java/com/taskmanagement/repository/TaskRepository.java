package com.taskmanagement.repository;

import java.util.List;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.taskmanagement.entity.Task;

public interface TaskRepository extends JpaRepository<Task, Long> {

    // Get all tasks belonging to a particular user

    List<Task> findAllByUser_IdOrderByCreatedAtDesc(Long userId);


    // Find task by ID and user ID

    Optional<Task> findByIdAndUser_Id(Long taskId, Long userId);

}