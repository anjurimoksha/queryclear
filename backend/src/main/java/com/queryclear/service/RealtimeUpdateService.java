package com.queryclear.service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;

import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import com.queryclear.dto.AnswerResponse;
import com.queryclear.dto.QueryResponse;

@Service
public class RealtimeUpdateService {

    private final List<SseEmitter> queryEmitters = new CopyOnWriteArrayList<>();
    private final Map<Long, CopyOnWriteArrayList<SseEmitter>> answerEmitters = new ConcurrentHashMap<>();

    public SseEmitter registerQueryStream() {
        return registerEmitter(queryEmitters);
    }

    public SseEmitter registerAnswerStream(Long queryId) {
        CopyOnWriteArrayList<SseEmitter> emitters = answerEmitters.computeIfAbsent(queryId, id -> new CopyOnWriteArrayList<>());
        return registerEmitter(emitters);
    }

    public void broadcastQueryCreated(QueryResponse response) {
        sendEvent(queryEmitters, "query-created", response);
    }

    public void broadcastQueryUpdated(QueryResponse response) {
        sendEvent(queryEmitters, "query-updated", response);
    }

    public void broadcastAnswerCreated(Long queryId, AnswerResponse response) {
        CopyOnWriteArrayList<SseEmitter> emitters = answerEmitters.get(queryId);
        if (emitters != null) {
            sendEvent(emitters, "answer-created", response);
            if (emitters.isEmpty()) {
                answerEmitters.remove(queryId);
            }
        }
    }

    private SseEmitter registerEmitter(List<SseEmitter> emitters) {
        SseEmitter emitter = new SseEmitter(0L);
        emitters.add(emitter);

        emitter.onCompletion(() -> emitters.remove(emitter));
        emitter.onTimeout(() -> {
            emitter.complete();
            emitters.remove(emitter);
        });
        emitter.onError(ex -> emitters.remove(emitter));
        return emitter;
    }

    private void sendEvent(List<SseEmitter> emitters, String eventName, Object payload) {
        List<SseEmitter> deadEmitters = new ArrayList<>();
        for (SseEmitter emitter : emitters) {
            try {
                emitter.send(SseEmitter.event().name(eventName).data(payload));
            } catch (IOException | IllegalStateException ex) {
                deadEmitters.add(emitter);
            }
        }

        if (!deadEmitters.isEmpty()) {
            emitters.removeAll(deadEmitters);
            deadEmitters.forEach(emitter -> {
                try {
                    emitter.complete();
                } catch (IllegalStateException ignored) {
                    // emitter already completed/failed; nothing else to do
                }
            });
        }
    }
}
