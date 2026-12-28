package com.mapper;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.dto.AdminDTO.AdminRegistrationDTO;
import com.entity.Admin;
@Component
public class AdminMapper {
    private final PasswordEncoder passwordEncoder;

    @Autowired
    public AdminMapper(@Lazy PasswordEncoder passwordEncoder){
        this.passwordEncoder=passwordEncoder;
    }

    public Admin toEntity(AdminRegistrationDTO adminRegistrationDTO){
        Admin admin=new Admin();
        admin.setEmail(adminRegistrationDTO.getEmail());;
        admin.setCreatedAt(adminRegistrationDTO.getCreatedAt());
        admin.setPassword(passwordEncoder.encode(adminRegistrationDTO.getPassword()));
        return admin;
    }
}
