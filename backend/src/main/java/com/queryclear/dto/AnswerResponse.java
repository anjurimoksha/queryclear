package com.queryclear.dto;

import java.time.LocalDateTime;

import com.queryclear.model.Answer;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AnswerResponse {

    private Long id;
    private Long queryId;
    private String queryTitle;
    private String content;
    private Integer upvotes;
    private Boolean isAccepted;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private AuthorSummary author;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AuthorSummary {
        private Long id;
        private String username;
        private String role;
    }

    public static AnswerResponse fromEntity(Answer answer) {
        AnswerResponse response = new AnswerResponse();
        response.setId(answer.getId());
        response.setQueryId(answer.getQuery().getId());
    response.setQueryTitle(answer.getQuery().getTitle());
        response.setContent(answer.getContent());
        response.setUpvotes(answer.getUpvotes());
        response.setIsAccepted(answer.getIsAccepted());
        response.setCreatedAt(answer.getCreatedAt());
        response.setUpdatedAt(answer.getUpdatedAt());

        AnswerResponse.AuthorSummary authorSummary = new AnswerResponse.AuthorSummary();
        authorSummary.setId(answer.getAuthor().getId());
        authorSummary.setUsername(answer.getAuthor().getUsername());
        authorSummary.setRole(answer.getAuthor().getRole().name());
        response.setAuthor(authorSummary);
        return response;
    }
}
