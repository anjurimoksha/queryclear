package com.queryclear.service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.queryclear.dto.AnswerResponse;
import com.queryclear.dto.QueryRequest;
import com.queryclear.dto.QueryResponse;
import com.queryclear.model.Answer;
import com.queryclear.model.Query;
import com.queryclear.model.Tag;
import com.queryclear.model.User;
import com.queryclear.repository.AnswerRepository;
import com.queryclear.repository.QueryRepository;
import com.queryclear.repository.TagRepository;
import com.queryclear.repository.UserRepository;

@Service
public class QueryService {
    
    @Autowired
    private QueryRepository queryRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private TagRepository tagRepository;
    
    @Autowired
    private AnswerRepository answerRepository;
    
    @Autowired
    private ConfidenceService confidenceService;

    @Autowired
    private RealtimeUpdateService realtimeUpdateService;
    
    @Transactional
    public QueryResponse createQuery(QueryRequest request, String username) {
        User author = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Query query = new Query();
        query.setTitle(request.getTitle());
        query.setDescription(request.getDescription());
        query.setIsAnonymous(request.getIsAnonymous() != null ? request.getIsAnonymous() : false);
        query.setAuthor(author);
        
        if (request.getTags() != null && !request.getTags().isEmpty()) {
            Set<Tag> tags = new HashSet<>();
            for (String tagName : request.getTags()) {
                Tag tag = tagRepository.findByName(tagName)
                        .orElseGet(() -> {
                            Tag newTag = new Tag();
                            newTag.setName(tagName);
                            return tagRepository.save(newTag);
                        });
                tags.add(tag);
            }
            query.setTags(tags);
        }
        
    Query savedQuery = queryRepository.save(query);
    confidenceService.addPointsForAskedQuery(author);

    QueryResponse response = QueryResponse.fromEntity(savedQuery);
    realtimeUpdateService.broadcastQueryCreated(response);
    return response;
    }
    
    @Transactional(readOnly = true)
    public List<QueryResponse> getAllQueries() {
        return queryRepository.findAll().stream()
                .map(QueryResponse::fromEntity)
                .collect(Collectors.toList());
    }
    
    @Transactional
    public QueryResponse getQueryById(Long id) {
        Query query = queryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Query not found"));
        
        query.setViewCount(query.getViewCount() + 1);
        queryRepository.save(query);
        
        return QueryResponse.fromEntity(query);
    }
    
    @Transactional(readOnly = true)
    public List<QueryResponse> searchQueries(String keyword, Boolean isResolved) {
        return queryRepository.searchQueries(keyword, isResolved).stream()
                .map(QueryResponse::fromEntity)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<QueryResponse> getQueriesByUser(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        return queryRepository.findByAuthor(user).stream()
                .map(QueryResponse::fromEntity)
                .collect(Collectors.toList());
    }
    
    @Transactional
    public QueryResponse updateQuery(Long id, QueryRequest request, String username) {
        Query query = queryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Query not found"));
        
        if (!query.getAuthor().getUsername().equals(username)) {
            throw new RuntimeException("You are not authorized to update this query");
        }
        
        query.setTitle(request.getTitle());
        query.setDescription(request.getDescription());
        
        if (request.getTags() != null) {
            Set<Tag> tags = new HashSet<>();
            for (String tagName : request.getTags()) {
                Tag tag = tagRepository.findByName(tagName)
                        .orElseGet(() -> {
                            Tag newTag = new Tag();
                            newTag.setName(tagName);
                            return tagRepository.save(newTag);
                        });
                tags.add(tag);
            }
            query.setTags(tags);
        }
        
    Query updatedQuery = queryRepository.save(query);
    QueryResponse response = QueryResponse.fromEntity(updatedQuery);
    realtimeUpdateService.broadcastQueryUpdated(response);
    return response;
    }
    
    @Transactional
    public void deleteQuery(Long id, String username) {
        Query query = queryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Query not found"));
        
        if (!query.getAuthor().getUsername().equals(username)) {
            throw new RuntimeException("You are not authorized to delete this query");
        }
        
        queryRepository.delete(query);
    }
    
    // --- THIS METHOD IS NOW FIXED ---
    @Transactional
    public QueryResponse upvoteQuery(Long id, String username) {
        Query query = queryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Query not found"));
        
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getUpvotedQueries().contains(query)) {
            // User has already voted, let's de-vote (remove vote)
            query.setUpvotes(query.getUpvotes() - 1);
            user.getUpvotedQueries().remove(query);
        } else {
            // User has not voted, add the vote
            query.setUpvotes(query.getUpvotes() + 1);
            user.getUpvotedQueries().add(query);
            
            // Only add confidence points on the *first* upvote
            if (!query.getIsAnonymous()) {
                confidenceService.addPointsForReceivedUpvote(query.getAuthor());
            }
        }
        
    userRepository.save(user);
    Query updatedQuery = queryRepository.save(query);

    QueryResponse response = QueryResponse.fromEntity(updatedQuery);
    realtimeUpdateService.broadcastQueryUpdated(response);
    return response;
    }
    
    @Transactional
    public QueryResponse markQueryAsResolved(Long id, String username) {
        Query query = queryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Query not found"));
        
        if (!query.getAuthor().getUsername().equals(username)) {
            throw new RuntimeException("You are not authorized to resolve this query");
        }
        
    query.setIsResolved(true);
    Query updatedQuery = queryRepository.save(query);

    QueryResponse response = QueryResponse.fromEntity(updatedQuery);
    realtimeUpdateService.broadcastQueryUpdated(response);
    return response;
    }
    
    @Transactional
    public AnswerResponse createAnswer(Long queryId, String content, String username) {
        Query query = queryRepository.findById(queryId)
                .orElseThrow(() -> new RuntimeException("Query not found"));
        
        User author = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Answer answer = new Answer();
        answer.setContent(content);
        answer.setQuery(query);
        answer.setAuthor(author);
        
    Answer savedAnswer = answerRepository.save(answer);
    confidenceService.addPointsForAnsweredQuery(author);

    AnswerResponse response = AnswerResponse.fromEntity(savedAnswer);
    realtimeUpdateService.broadcastAnswerCreated(queryId, response);
    Query updatedQuery = queryRepository.findById(queryId)
        .orElseThrow(() -> new RuntimeException("Query not found"));
    realtimeUpdateService.broadcastQueryUpdated(QueryResponse.fromEntity(updatedQuery));
    return response;
    }
    
    @Transactional(readOnly = true)
    public List<AnswerResponse> getAnswersByQuery(Long queryId) {
    Query query = queryRepository.findById(queryId)
        .orElseThrow(() -> new RuntimeException("Query not found"));
        
    return answerRepository.findByQueryOrderByUpvotesDesc(query).stream()
        .map(AnswerResponse::fromEntity)
        .collect(Collectors.toList());
    }
    
    // --- THIS METHOD IS NOW FIXED ---
    @Transactional
    public AnswerResponse upvoteAnswer(Long answerId, String username) {
        Answer answer = answerRepository.findById(answerId)
                .orElseThrow(() -> new RuntimeException("Answer not found"));

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getUpvotedAnswers().contains(answer)) {
            // User has already voted, de-vote
            answer.setUpvotes(answer.getUpvotes() - 1);
            user.getUpvotedAnswers().remove(answer);
        } else {
            // User has not voted, add the vote
            answer.setUpvotes(answer.getUpvotes() + 1);
            user.getUpvotedAnswers().add(answer);

            // Only add confidence points on the *first* upvote
            confidenceService.addPointsForReceivedUpvote(answer.getAuthor());
        }

        userRepository.save(user);
        Answer updatedAnswer = answerRepository.save(answer);

        AnswerResponse response = AnswerResponse.fromEntity(updatedAnswer);
        realtimeUpdateService.broadcastAnswerCreated(updatedAnswer.getQuery().getId(), response);
        QueryResponse queryResponse = QueryResponse.fromEntity(updatedAnswer.getQuery());
        realtimeUpdateService.broadcastQueryUpdated(queryResponse);
        return response;
    }
}