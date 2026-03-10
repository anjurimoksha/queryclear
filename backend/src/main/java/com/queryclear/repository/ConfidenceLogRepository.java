package com.queryclear.repository;

import com.queryclear.model.ConfidenceLog;
import com.queryclear.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ConfidenceLogRepository extends JpaRepository<ConfidenceLog, Long> {
    
    List<ConfidenceLog> findByUserOrderByCreatedAtDesc(User user);
    
    @org.springframework.data.jpa.repository.Query("SELECT cl FROM ConfidenceLog cl WHERE cl.user = :user AND cl.createdAt >= :startDate")
    List<ConfidenceLog> findByUserAndDateAfter(@Param("user") User user, 
                                                @Param("startDate") LocalDateTime startDate);
    
    @org.springframework.data.jpa.repository.Query("SELECT SUM(cl.pointsChanged) FROM ConfidenceLog cl WHERE cl.user = :user")
    Integer getTotalPointsByUser(@Param("user") User user);
}