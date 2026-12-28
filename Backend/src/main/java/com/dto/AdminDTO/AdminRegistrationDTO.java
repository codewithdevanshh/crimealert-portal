package com.dto.AdminDTO;

import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;

public class AdminRegistrationDTO {
    private String email;
    private String password;
   @CreationTimestamp
    private LocalDateTime createdAt;
   public String getEmail() {
    return email;
   }
   public void setEmail(String email) {
    this.email = email;
   }
   public String getPassword() {
    return password;
   }
   public void setPassword(String password) {
    this.password = password;
   }
   public LocalDateTime getCreatedAt() {
    return createdAt;
   }
   public void setCreatedAt(LocalDateTime createdAt) {
    this.createdAt = createdAt;
   }
   public AdminRegistrationDTO(String email, String password, LocalDateTime createdAt) {
    super();
    this.email = email;
    this.password = password;
    this.createdAt = createdAt;
   }
    public AdminRegistrationDTO(){}

}
