package com.queryclear.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.queryclear.model.Query;
import com.queryclear.model.User;

@Repository
public interface QueryRepository extends JpaRepository<Query, Long>, JpaSpecificationExecutor<Query> {
    
    List<Query> findByAuthor(User author);
    
    List<Query> findByIsResolvedOrderByCreatedAtDesc(Boolean isResolved);
    long countByIsResolved(Boolean isResolved);
    List<Query> findTop5ByIsResolvedOrderByCreatedAtDesc(Boolean isResolved);
    List<Query> findTop5ByOrderByCreatedAtDesc();
    
    @org.springframework.data.jpa.repository.Query("SELECT q FROM Query q WHERE " +
              "(:keyword IS NULL OR LOWER(q.title) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
              "OR LOWER(q.description) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
              "AND (:isResolved IS NULL OR q.isResolved = :isResolved) " +
              "ORDER BY q.createdAt DESC")
    List<Query> searchQueries(@Param("keyword") String keyword, 
                              @Param("isResolved") Boolean isResolved);
    
    @org.springframework.data.jpa.repository.Query("SELECT q FROM Query q JOIN q.tags t WHERE t.name IN :tagNames")
    List<Query> findByTagNames(@Param("tagNames") List<String> tagNames);
    
    @org.springframework.data.jpa.repository.Query("SELECT COUNT(q) FROM Query q WHERE q.createdAt >= :startDate")
    Long countQueriesAfterDate(@Param("startDate") LocalDateTime startDate);
    
    @org.springframework.data.jpa.repository.Query("SELECT COUNT(q) FROM Query q WHERE q.createdAt BETWEEN :startDate AND :endDate")
    Long countQueriesBetweenDates(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    List<Query> findTop10ByOrderByUpvotesDesc();

    @org.springframework.data.jpa.repository.Query("SELECT t.name, COUNT(q) FROM Query q JOIN q.tags t GROUP BY t.name ORDER BY COUNT(q) DESC")
    List<Object[]> findTopTagUsage(Pageable pageable);
}