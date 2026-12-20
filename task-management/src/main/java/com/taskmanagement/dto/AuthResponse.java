package com.taskmanagement.dto;

public class AuthResponse {

    private String message;

    private String token;

    private String name;

    private String email;

    public AuthResponse() {
    }

    public AuthResponse(String message, String token,
                        String name, String email) {

        this.message = message;
        this.token = token;
        this.name = name;
        this.email = email;
    }

    public String getMessage() {
        return message;
    }

    public String getToken() {
        return token;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }
}