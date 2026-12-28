package com.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dto.AdminDTO.AdminLoginDTO;
import com.dto.AdminDTO.AdminRegistrationDTO;
import com.dto.CitizenDTO.CitizenLogin;
import com.entity.Admin;
import com.entity.Citizen;
import com.entity.Complaint;
import com.entity.LawEnforcement;
import com.service.AdminService;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;


@RestController
@RequestMapping("/api/admin")
public class AdminPortal {
    private AdminService adminService;

    public AdminPortal(AdminService adminService){
        this.adminService=adminService;
    }

    @GetMapping("/allCitizen")
    public ResponseEntity<List<Citizen>> getAllCitizen(){
        List<Citizen> list=adminService.findAllCitizen();
        return new ResponseEntity<List<Citizen>>(list,HttpStatus.OK);
    }

    @GetMapping("/allLawEnforcement")
    public ResponseEntity<List<LawEnforcement>> getAllLawEnforcement(){
        List<LawEnforcement> list=adminService.findAllLawEnforcement();
        return new ResponseEntity<List<LawEnforcement>>(list,HttpStatus.OK);
    }

    @GetMapping("complaint/{citizenId}")
        public ResponseEntity<List<Complaint>> getComplaintsByCitizenId(@PathVariable Long citizenId){
            List<Complaint> list =adminService.findComplaintsById(citizenId);
            return new ResponseEntity<List<Complaint>>(list,HttpStatus.OK);
        }
    @PostMapping("/register")
    public ResponseEntity<String> adminRegistration(@RequestBody AdminRegistrationDTO adminRegistrationDTO){
        Admin admin=adminService.register(adminRegistrationDTO);
        return ResponseEntity.ok("Admin Registered Successfully "+admin.getEmail());
    }
    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@RequestBody AdminLoginDTO adminLoginDTO, HttpServletResponse response, jakarta.servlet.http.HttpServletRequest request){
        String token = adminService.login(adminLoginDTO);
        String UUID = adminService.fetchUUID(adminLoginDTO.getEmail());
        Cookie cookie = new Cookie("auth_token", token);
        cookie.setHttpOnly(true);
        cookie.setAttribute("SameSite", "Strict");
        cookie.setSecure(request.isSecure());
        cookie.setPath("/");
        cookie.setMaxAge(10*60*60);
        response.addCookie(cookie);
        Map<String,String> res = new HashMap<>();
    res.put("message", "Login successful");

    res.put("UUID", UUID);
        return ResponseEntity.ok(res);
    }
}