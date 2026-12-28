package com.service;

import java.util.List;

import com.dto.AdminDTO.AdminLoginDTO;
import com.dto.AdminDTO.AdminRegistrationDTO;
import com.entity.Admin;
import com.entity.Citizen;
import com.entity.Complaint;
import com.entity.LawEnforcement;

public interface AdminService {

    List<Citizen> findAllCitizen();

    List<LawEnforcement> findAllLawEnforcement();

    List<Complaint> findComplaintsById(Long citizenId);

    Admin register(AdminRegistrationDTO adminRegistrationDTO);

    String login(AdminLoginDTO adminLoginDTO);

    String fetchUUID(String email);
    
}
