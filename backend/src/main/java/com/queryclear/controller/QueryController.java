package com.queryclear.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import com.queryclear.dto.QueryRequest;
import com.queryclear.dto.QueryResponse;
import com.queryclear.service.QueryService;
import com.queryclear.service.RealtimeUpdateService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/queries")
@CrossOrigin(origins = "*")
public class QueryController {
    
    @Autowired
    private QueryService queryService;

    @Autowired
    private RealtimeUpdateService realtimeUpdateService;
    
    @PostMapping
    public ResponseEntity<?> createQuery(@Valid @RequestBody QueryRequest request, 
                                         Authentication authentication) {
        try {
            String username = authentication.getName();
            QueryResponse response = queryService.createQuery(request, username);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping
    public ResponseEntity<List<QueryResponse>> getAllQueries() {
        List<QueryResponse> queries = queryService.getAllQueries();
        return ResponseEntity.ok(queries);
    }

    @GetMapping(value = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter streamQueries() {
        return realtimeUpdateService.registerQueryStream();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getQueryById(@PathVariable Long id) {
        try {
            QueryResponse response = queryService.getQueryById(id);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<QueryResponse>> searchQueries(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Boolean isResolved) {
        List<QueryResponse> queries = queryService.searchQueries(keyword, isResolved);
        return ResponseEntity.ok(queries);
    }
    
    @GetMapping("/user/{username}")
    public ResponseEntity<?> getQueriesByUser(@PathVariable String username) {
        try {
            List<QueryResponse> queries = queryService.getQueriesByUser(username);
            return ResponseEntity.ok(queries);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateQuery(@PathVariable Long id,
                                         @Valid @RequestBody QueryRequest request,
                                         Authentication authentication) {
        try {
            String username = authentication.getName();
            QueryResponse response = queryService.updateQuery(id, request, username);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteQuery(@PathVariable Long id, 
                                         Authentication authentication) {
        try {
            String username = authentication.getName();
            queryService.deleteQuery(id, username);
            return ResponseEntity.ok(Map.of("message", "Query deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @PostMapping("/{id}/upvote")
    public ResponseEntity<?> upvoteQuery(@PathVariable Long id, 
                                         Authentication authentication) {
        try {
            String username = authentication.getName();
            QueryResponse response = queryService.upvoteQuery(id, username);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @PostMapping("/{id}/resolve")
    public ResponseEntity<?> markQueryAsResolved(@PathVariable Long id, 
                                                  Authentication authentication) {
        try {
            String username = authentication.getName();
            QueryResponse response = queryService.markQueryAsResolved(id, username);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
