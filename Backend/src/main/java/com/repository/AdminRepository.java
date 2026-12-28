package com.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.entity.Admin;
import com.entity.Citizen;
import com.entity.Complaint;
import com.entity.LawEnforcement;


@Repository
public interface AdminRepository extends JpaRepository<Admin, Long> {

    @Query("SELECT c FROM Citizen c")
    List<Citizen> findCitizenAll();

    @Query("SELECT l FROM LawEnforcement l")
List<LawEnforcement> findLawEnforcementAll();

@Query("SELECT c FROM Complaint c WHERE c.witness.id = :citizenId")
List<Complaint> findComplaintsById(Long citizenId);

Optional<Admin> findByEmail(String email);

@Query("SELECT cast(a.id as string) FROM Admin a WHERE a.email = :email")
    String getUUIDByEmail(@Param("email") String email);
}
