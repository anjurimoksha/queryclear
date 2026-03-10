package com.queryclear.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "confidence_logs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ConfidenceLog {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Reason reason;
    
    @Column(name = "points_changed", nullable = false)
    private Integer pointsChanged;
    
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
    
    public enum Reason {
        ASKED_QUERY,
        ANSWERED_QUERY,
        RECEIVED_UPVOTE
    }
}