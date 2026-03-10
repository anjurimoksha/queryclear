package com.queryclear.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.queryclear.model.Answer;
import com.queryclear.model.Query;
import com.queryclear.model.User;

@Repository
public interface AnswerRepository extends JpaRepository<Answer, Long> {
    
    List<Answer> findByQuery(Query query);
    
    List<Answer> findByAuthor(User author);
    
    List<Answer> findByQueryOrderByUpvotesDesc(Query query);

    List<Answer> findTop5ByOrderByCreatedAtDesc();
    
    @org.springframework.data.jpa.repository.Query("SELECT COUNT(a) FROM Answer a WHERE a.createdAt >= :startDate")
    Long countAnswersAfterDate(@Param("startDate") LocalDateTime startDate);

    @org.springframework.data.jpa.repository.Query("SELECT COUNT(a) FROM Answer a WHERE a.createdAt BETWEEN :startDate AND :endDate")
    Long countAnswersBetweenDates(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @org.springframework.data.jpa.repository.Query("SELECT a FROM Answer a WHERE a.query = :query AND a.isAccepted = true")
    List<Answer> findAcceptedAnswerByQuery(@Param("query") Query query);

    @org.springframework.data.jpa.repository.Query("SELECT a.author.username, a.author.role, COUNT(a) FROM Answer a GROUP BY a.author.username, a.author.role ORDER BY COUNT(a) DESC")
    List<Object[]> findTopContributors(Pageable pageable);
}