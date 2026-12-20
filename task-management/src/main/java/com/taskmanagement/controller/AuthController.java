package com.taskmanagement.controller;

import org.springframework.http.HttpStatus;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import org.springframework.web.server.ResponseStatusException;

import org.springframework.validation.annotation.Validated;

import jakarta.validation.Valid;

import com.taskmanagement.dto.AuthResponse;
import com.taskmanagement.dto.LoginRequest;
import com.taskmanagement.dto.RegisterRequest;

import com.taskmanagement.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@Validated
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {

        this.authService = authService;

    }

    // REGISTER API

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        try {

            AuthResponse response = authService.register(request);

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(response);

        } catch (RuntimeException exception) {

            if ("Email is already registered".equals(
                    exception.getMessage())) {

                throw new ResponseStatusException(
                        HttpStatus.CONFLICT,
                        exception.getMessage()
                );

            }

            throw exception;

        }
    }

    // LOGIN API

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody LoginRequest request) {

        try {

            AuthResponse response = authService.login(request);

            return ResponseEntity.ok(response);

        } catch (org.springframework.security.core.AuthenticationException exception) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password"
            );

        }
    }
}