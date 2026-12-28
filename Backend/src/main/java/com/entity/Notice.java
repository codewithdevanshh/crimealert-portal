package com.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;

import java.time.LocalDateTime;

@Entity
public class Notice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long noticeId;

    @Column(nullable = false, length = 1000)
    private String content;

    private LocalDateTime createdAt;

    private LocalDateTime editedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "law_enforcement_id", nullable = false)
    private LawEnforcement createdBy;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        editedAt = createdAt;
    }

    @PreUpdate
    protected void onUpdate() {
        editedAt = LocalDateTime.now();
    }

    // Getters and Setters

    public Long getNoticeId() {
        return noticeId;
    }

    public void setNoticeId(Long noticeId) {
        this.noticeId = noticeId;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getEditedAt() {
        return editedAt;
    }

    public LawEnforcement getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(LawEnforcement createdBy) {
        this.createdBy = createdBy;
    }
}