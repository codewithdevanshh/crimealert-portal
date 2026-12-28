package com.dto;

import java.time.LocalDateTime;

public class NoticeDTO {
    private Long noticeId;
    private String content;
    private LocalDateTime createdAt;
    private LocalDateTime editedAt;
    private String createdById; // LawEnforcement UUID or ID

    public NoticeDTO() {}

    public NoticeDTO(Long noticeId, String content, LocalDateTime createdAt, LocalDateTime editedAt, String createdById) {
        this.noticeId = noticeId;
        this.content = content;
        this.createdAt = createdAt;
        this.editedAt = editedAt;
        this.createdById = createdById;
    }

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

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getEditedAt() {
        return editedAt;
    }

    public void setEditedAt(LocalDateTime editedAt) {
        this.editedAt = editedAt;
    }

    public String getCreatedById() {
        return createdById;
    }

    public void setCreatedById(String createdById) {
        this.createdById = createdById;
    }
}