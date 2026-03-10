package com.queryclear.dto;

import com.queryclear.model.Query;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.Set;
import java.util.stream.Collectors;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QueryResponse {
    private Long id;
    private String title;
    private String description;
    private Boolean isAnonymous;
    private String authorUsername;
    private Long authorId;
    private Integer upvotes;
    private Integer viewCount;
    private Set<String> tags;
    private Integer answerCount;
    private Boolean isResolved;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    public static QueryResponse fromEntity(Query query) {
        QueryResponse response = new QueryResponse();
        response.setId(query.getId());
        response.setTitle(query.getTitle());
        response.setDescription(query.getDescription());
        response.setIsAnonymous(query.getIsAnonymous());
        
        // Handle anonymous queries
        if (query.getIsAnonymous()) {
            response.setAuthorUsername("Anonymous");
            response.setAuthorId(null);
        } else {
            response.setAuthorUsername(query.getAuthor().getUsername());
            response.setAuthorId(query.getAuthor().getId());
        }
        
        response.setUpvotes(query.getUpvotes());
        response.setViewCount(query.getViewCount());
        response.setTags(query.getTags().stream()
                .map(tag -> tag.getName())
                .collect(Collectors.toSet()));
        response.setAnswerCount(query.getAnswers().size());
        response.setIsResolved(query.getIsResolved());
        response.setCreatedAt(query.getCreatedAt());
        response.setUpdatedAt(query.getUpdatedAt());
        
        return response;
    }
}
