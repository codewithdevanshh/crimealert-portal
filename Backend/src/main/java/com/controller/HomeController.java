package com.controller;

import java.util.List;
import java.util.Map;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import com.dto.ComplaintDTO;
import com.entity.Complaint;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.server.ResponseStatusException;
import com.repository.ComplaintRepository;
import com.service.ComplaintService;
import com.repository.CitizenRepository;
import com.entity.Citizen;

import java.nio.file.Path;
import java.nio.file.Paths;


@RestController
@RequestMapping("/api")

@Validated
public class HomeController {

    private ComplaintService complaintService;
    private ComplaintRepository complaintRepository;
    private CitizenRepository citizenRepository;

    public HomeController(
        ComplaintService complaintService,
        ComplaintRepository complaintRepository,
        CitizenRepository citizenRepository
    ) {
        this.complaintService = complaintService;
        this.complaintRepository = complaintRepository;
        this.citizenRepository = citizenRepository;
    }

    @GetMapping("/home")
    public String home() {
        return "Welcome to the Home Page!";
    }

    @GetMapping("/test")
    public String law() {
        return "law enforcement";
    }

    private static void requireOwner(Citizen citizen, long id) {
        if (citizen == null || citizen.getUuid().longValue() != id) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Access denied");
        }
    }

    private ComplaintDTO readableCase(Integer id, Object principal) {
        var record = complaintService.getComplaintById(id);
        if (principal instanceof Citizen citizen) requireOwner(citizen, record.getWitnessId());
        else if (!(principal instanceof com.entity.LawEnforcement))
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Access denied");
        return record;
    }

    @PostMapping("/complaints")
    public ResponseEntity<String> createComplaint(@jakarta.validation.Valid @RequestBody ComplaintDTO dto,
            @AuthenticationPrincipal Citizen citizen) {
        if (dto.getSupportingDocument() != null && !dto.getSupportingDocument().isBlank()) {
            FileUploadController.resolve(dto.getSupportingDocument(), citizen.getUuid());
        } else dto.setSupportingDocument(null);
        dto.setUuid(null);
        dto.setCreatedAt(null);
        dto.setAssignedToId(null);
        dto.setStatus("Pending");
        dto.setWitnessId(citizen.getUuid());
        complaintService.addComplaint(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body("Complaint added successfully");
    }

    @GetMapping("/complaints/summary")
    public Map<String, Long> summary() {
        Map<String, Long> counts = new java.util.LinkedHashMap<>();
        for (String label : List.of("Pending", "In-Progress", "Accepted", "Solved", "Rejected"))
            counts.put(label, 0L);
        for (var row : complaintRepository.byStatus()) counts.put(row.getStatus(), row.getAmount());
        return counts;
    }

    @GetMapping("/complaints/all")
    public List<ComplaintDTO> allCases() {
        return complaintService.findAllComplaints();
    }

    @GetMapping("/citizen/{citizenId}/allComplaints")
    public List<ComplaintDTO> history(@PathVariable Long citizenId, @AuthenticationPrincipal Citizen citizen) {
        requireOwner(citizen, citizenId);
        return complaintService.findAllComplaintsCitizenId(citizenId);
    }

    @GetMapping("/complaints/{complaintId}")
    public ComplaintDTO detail(@PathVariable Integer complaintId, @AuthenticationPrincipal Object principal) {
        return readableCase(complaintId, principal);
    }

    @GetMapping("/complaints/{complaintId}/uploadedDocument")
    public String document(@PathVariable Integer complaintId, @AuthenticationPrincipal Object principal) {
        return readableCase(complaintId, principal).getSupportingDocument();
    }

    @GetMapping("/complaints/{complaintId}/download")
    public ResponseEntity<Resource> download(@PathVariable Integer complaintId, @AuthenticationPrincipal Object principal) {
        var record = readableCase(complaintId, principal);
        Path file = FileUploadController.resolve(record.getSupportingDocument(), record.getWitnessId());
        return ResponseEntity.ok().header("Content-Disposition", "attachment; filename=\"" + file.getFileName() + "\"")
            .contentType(org.springframework.http.MediaType.APPLICATION_OCTET_STREAM)
            .body(new org.springframework.core.io.FileSystemResource(file));
    }

    @PutMapping("/complaints/{complaintId}/status")
    public String updateStatus(@PathVariable Integer complaintId, @RequestBody Map<String,String> body) {
        String status = body.get("status");
        if (status == null || !java.util.Set.of("Pending", "Accepted", "In-Progress", "Solved", "Rejected").contains(status))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid case status");
        Complaint complaint = complaintRepository.findById(complaintId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Case not found"));
        complaint.setStatus(status);
        complaintRepository.save(complaint);
        return "Status updated successfully";
    }

    @GetMapping("/citizen/{uuid}/complaintStats")
    public Map<String,Long> stats(@PathVariable long uuid, @AuthenticationPrincipal Citizen citizen) {
        requireOwner(citizen, uuid);
        var counts = complaintRepository.totalsFor(citizen.getUuid());
        return Map.of("total", counts.getTotal(), "open", counts.getOpenCount(), "resolved", counts.getResolvedCount());
    }

    @GetMapping("/citizen/{uuid}")
    public Map<String,String> profile(@PathVariable Long uuid, @AuthenticationPrincipal Citizen citizen) {
        requireOwner(citizen, uuid);
        return Map.of("name", citizen.getName());
    }
}
