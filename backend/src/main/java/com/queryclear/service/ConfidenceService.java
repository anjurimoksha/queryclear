package com.queryclear.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.queryclear.model.ConfidenceLog;
import com.queryclear.model.User;
import com.queryclear.repository.ConfidenceLogRepository;
import com.queryclear.repository.UserRepository;

@Service
public class ConfidenceService {
    
    @Autowired
    private ConfidenceLogRepository confidenceLogRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    private static final int POINTS_ASKED_QUERY = 5;
    private static final int POINTS_ANSWERED_QUERY = 10;
    private static final int POINTS_RECEIVED_UPVOTE = 2;
    
    @Transactional
    public void addPointsForAskedQuery(User user) {
        updateConfidenceScore(user, ConfidenceLog.Reason.ASKED_QUERY, POINTS_ASKED_QUERY);
    }
    
    @Transactional
    public void addPointsForAnsweredQuery(User user) {
        updateConfidenceScore(user, ConfidenceLog.Reason.ANSWERED_QUERY, POINTS_ANSWERED_QUERY);
    }
    
    @Transactional
    public void addPointsForReceivedUpvote(User user) {
        updateConfidenceScore(user, ConfidenceLog.Reason.RECEIVED_UPVOTE, POINTS_RECEIVED_UPVOTE);
    }
    
    @Transactional
    private void updateConfidenceScore(User user, ConfidenceLog.Reason reason, int points) {
        int currentScore = user.getConfidenceScore() != null ? user.getConfidenceScore() : 0;
        user.setConfidenceScore(currentScore + points);
        userRepository.save(user);
        
        // Create confidence log entry
        ConfidenceLog log = new ConfidenceLog();
        log.setUser(user);
        log.setReason(reason);
        log.setPointsChanged(points);
        confidenceLogRepository.save(log);
    }
    
    public List<ConfidenceLog> getUserConfidenceLogs(User user) {
        return confidenceLogRepository.findByUserOrderByCreatedAtDesc(user);
    }
    
    public Integer getUserTotalPoints(User user) {
        Integer total = confidenceLogRepository.getTotalPointsByUser(user);
        return total != null ? total : 0;
    }
}
