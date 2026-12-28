package com.service.impl;

import java.util.List;
import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.dto.AdminDTO.AdminLoginDTO;
import com.dto.AdminDTO.AdminRegistrationDTO;
// import com.dto.CitizenDTO.CitizenLogin;
import com.entity.Admin;
import com.entity.Citizen;
import com.entity.Complaint;
import com.entity.LawEnforcement;
import com.exceptions.NoSuchUserFoundException;
import com.mapper.AdminMapper;
import com.repository.AdminRepository;
import com.service.AdminService;
import com.tokens.CommonJwtUtil;

@Service
public class AdminServiceImpl implements AdminService{
    private AdminRepository adminRepository;
    private AdminMapper adminMapper;
    
    private final PasswordEncoder passwordEncoder;
    private CommonJwtUtil jwtUtil;
    public AdminServiceImpl(AdminRepository adminRepository,AdminMapper adminMapper,PasswordEncoder passwordEncoder,CommonJwtUtil jwtUtil){
        this.adminRepository=adminRepository;
        this.adminMapper=adminMapper;
        this.jwtUtil=jwtUtil;
        this.passwordEncoder=passwordEncoder;
    }

    @Override
    public List<Citizen> findAllCitizen(){
        List<Citizen> list = adminRepository.findCitizenAll();
        return list;
    }

    @Override
    public List<LawEnforcement> findAllLawEnforcement(){
        List<LawEnforcement> list=adminRepository.findLawEnforcementAll();
        return list;
    }

    @Override
    public List<Complaint> findComplaintsById(Long id){
        List<Complaint> list= adminRepository.findComplaintsById(id);
        return list;
    }
    @Override
    public Admin register(AdminRegistrationDTO adminRegistrationDTO){
        Optional<Admin> adminPresent=adminRepository.findByEmail(adminRegistrationDTO.getEmail());
        if(adminPresent.isPresent()){
            throw new RuntimeException("Admin already present.");
        }
        Admin admin=adminMapper.toEntity(adminRegistrationDTO);
        return adminRepository.save(admin); 
    }
    @Override
    public String login(AdminLoginDTO adminLoginDTO) {
        Admin admin=adminRepository.findByEmail(adminLoginDTO.getEmail()).orElseThrow(() -> new org.springframework.security.authentication.BadCredentialsException("Invalid credentials"));
        if(!passwordEncoder.matches(adminLoginDTO.getPassword(), admin.getPassword())){
            throw new org.springframework.security.authentication.BadCredentialsException("Invalid credentials");
        }
        return jwtUtil.generateToken(admin.getEmail(), "ADMIN");
    }

    @Override
    public String fetchUUID(String email) {
        String UUID = null;
        
        UUID = adminRepository.getUUIDByEmail(email);
        if(UUID == null){
            throw new RuntimeException("User Not Found");
        }

        return UUID;
    }
}
