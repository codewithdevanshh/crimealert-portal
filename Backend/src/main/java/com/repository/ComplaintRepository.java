package com.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.entity.Citizen;
import com.entity.Complaint;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ComplaintRepository extends JpaRepository<Complaint, Integer> {


    @Query("SELECT c FROM Complaint c WHERE c.witness = :citizenId")
    List<Complaint> fetchComplaintWhereCitizenId(@Param("citizenId") Citizen citizenId);

    
    interface StatusCount {
        String getStatus();
        long getAmount();
    }

    @Query("select c.status as status, count(c) as amount from Complaint c group by c.status")
    List<StatusCount> byStatus();

    interface Totals {
        long getTotal();
        long getOpenCount();
        long getResolvedCount();
    }

    @Query("""
        select count(c) as total,
          coalesce(sum(case when lower(c.status) in ('pending','accepted','in-progress') then 1 else 0 end),0) as openCount,
          coalesce(sum(case when lower(c.status) in ('solved','rejected') then 1 else 0 end),0) as resolvedCount
        from Complaint c where c.witness.uuid = :id
        """)
    Totals totalsFor(@Param("id") Integer id);

    @Override
    @org.springframework.data.jpa.repository.EntityGraph(attributePaths = {"witness", "assignedTo"})
    List<Complaint> findAll();

    @Query("SELECT c.supportingDocument FROM Complaint c WHERE c.uuid = :complaintId")
    Optional<String> getUploadedDocument(@Param("complaintId") Integer complaintId);
}