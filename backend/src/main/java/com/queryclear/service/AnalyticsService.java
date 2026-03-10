package com.queryclear.service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.queryclear.dto.AnswerResponse;
import com.queryclear.dto.QueryResponse;
import com.queryclear.model.Query;
import com.queryclear.model.User;
import com.queryclear.repository.AnswerRepository;
import com.queryclear.repository.QueryRepository;
import com.queryclear.repository.UserRepository;

@Service
public class AnalyticsService {
    
    @Autowired
    private QueryRepository queryRepository;
    
    @Autowired
    private AnswerRepository answerRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Transactional(readOnly = true)
    public Map<String, Object> getTeacherDashboardAnalytics() {
        Map<String, Object> analytics = new HashMap<>();
        
        // Total queries
        long totalQueries = queryRepository.count();
        analytics.put("totalQueries", totalQueries);
        
        // Total answers
        long totalAnswers = answerRepository.count();
        analytics.put("totalAnswers", totalAnswers);
        
    // Active users by role
    long activeStudents = userRepository.countByRole(User.Role.ROLE_STUDENT);
    long activeTeachers = userRepository.countByRole(User.Role.ROLE_TEACHER);
    analytics.put("activeStudents", activeStudents);
    analytics.put("activeTeachers", activeTeachers);
        
        // Queries this week
        LocalDateTime oneWeekAgo = LocalDateTime.now().minusWeeks(1);
        Long queriesThisWeek = queryRepository.countQueriesAfterDate(oneWeekAgo);
        analytics.put("queriesThisWeek", queriesThisWeek);
        
        // Answers this week
        Long answersThisWeek = answerRepository.countAnswersAfterDate(oneWeekAgo);
        analytics.put("answersThisWeek", answersThisWeek);
        
        // Top queries by upvotes
    List<Query> topQueries = queryRepository.findTop10ByOrderByUpvotesDesc();
    analytics.put("topQueries", topQueries.stream()
        .map(QueryResponse::fromEntity)
        .collect(Collectors.toList()));
        
        // Resolved vs Unresolved queries
    analytics.put("resolvedQueriesCount", queryRepository.countByIsResolved(true));
    analytics.put("unresolvedQueriesCount", queryRepository.countByIsResolved(false));

    analytics.put("pendingQueries", queryRepository.findTop5ByIsResolvedOrderByCreatedAtDesc(false)
        .stream()
        .map(QueryResponse::fromEntity)
        .collect(Collectors.toList()));

    analytics.put("recentQueries", queryRepository.findTop5ByOrderByCreatedAtDesc()
        .stream()
        .map(QueryResponse::fromEntity)
        .collect(Collectors.toList()));

    analytics.put("recentAnswers", answerRepository.findTop5ByOrderByCreatedAtDesc()
        .stream()
        .map(AnswerResponse::fromEntity)
        .collect(Collectors.toList()));

    analytics.put("topContributors", answerRepository.findTopContributors(PageRequest.of(0, 5)).stream()
        .map(result -> {
            String username = (String) result[0];
            String role = result[1] != null ? result[1].toString() : null;
            Long total = (Long) result[2];
            Map<String, Object> contributor = new HashMap<>();
            contributor.put("username", username);
            contributor.put("role", role);
            contributor.put("answerCount", total);
            return contributor;
        })
        .collect(Collectors.toList()));

    analytics.put("topTags", queryRepository.findTopTagUsage(PageRequest.of(0, 5)).stream()
        .map(result -> {
            String tag = (String) result[0];
            Long total = (Long) result[1];
            Map<String, Object> tagStat = new HashMap<>();
            tagStat.put("tag", tag);
            tagStat.put("count", total);
            return tagStat;
        })
        .collect(Collectors.toList()));
        
        return analytics;
    }
    
    @Transactional(readOnly = true)
    public Map<String, Object> getQueryTrends() {
        Map<String, Object> trends = new HashMap<>();
        
        // Queries per day for the last 7 days
        Map<String, Long> queriesPerDay = new HashMap<>();
        Map<String, Long> answersPerDay = new HashMap<>();
        for (int i = 0; i < 7; i++) {
            LocalDateTime date = LocalDateTime.now().minusDays(i);
            LocalDateTime startOfDay = date.withHour(0).withMinute(0).withSecond(0);
            LocalDateTime endOfDay = date.withHour(23).withMinute(59).withSecond(59);
            
            Long queryCount = queryRepository.countQueriesBetweenDates(startOfDay, endOfDay);
            Long answerCount = answerRepository.countAnswersBetweenDates(startOfDay, endOfDay);
            queriesPerDay.put(date.toLocalDate().toString(), queryCount != null ? queryCount : 0L);
            answersPerDay.put(date.toLocalDate().toString(), answerCount != null ? answerCount : 0L);
        }
        trends.put("queriesPerDay", queriesPerDay);
        trends.put("answersPerDay", answersPerDay);
        
        return trends;
    }
}
