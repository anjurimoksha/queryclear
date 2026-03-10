package com.queryclear.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import com.queryclear.dto.AnswerResponse;
import com.queryclear.service.QueryService;
import com.queryclear.service.RealtimeUpdateService;

@RestController
@RequestMapping("/api/queries/{queryId}/answers")
@CrossOrigin(origins = "*")
public class AnswerController {
    
    @Autowired
    private QueryService queryService;

    @Autowired
    private RealtimeUpdateService realtimeUpdateService;
    
    @PostMapping
    public ResponseEntity<?> createAnswer(@PathVariable Long queryId,
                                          @RequestBody Map<String, String> request,
                                          Authentication authentication) {
        try {
            String username = authentication.getName();
            String content = request.get("content");
            
            if (content == null || content.trim().isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "Content is required"));
            }
            
            AnswerResponse answer = queryService.createAnswer(queryId, content, username);
            return ResponseEntity.ok(answer);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping
    public ResponseEntity<?> getAnswersByQuery(@PathVariable Long queryId) {
        try {
            List<AnswerResponse> answers = queryService.getAnswersByQuery(queryId);
            return ResponseEntity.ok(answers);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping(value = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter streamAnswers(@PathVariable Long queryId) {
        return realtimeUpdateService.registerAnswerStream(queryId);
    }

    @PostMapping("/{answerId}/upvote")
    public ResponseEntity<?> upvoteAnswer(@PathVariable Long queryId,
                                          @PathVariable Long answerId,
                                          Authentication authentication) {
        try {
            String username = authentication.getName();
            AnswerResponse answer = queryService.upvoteAnswer(answerId, username);
            return ResponseEntity.ok(answer);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
