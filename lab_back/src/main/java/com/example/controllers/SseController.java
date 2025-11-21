package com.example.controllers;

import com.example.model.Vehicle;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

@Slf4j
@RestController
@RequestMapping("/api/stream")
@CrossOrigin(origins = "http://localhost:3000")
public class SseController {

    private List<SseEmitter> emitterList = new CopyOnWriteArrayList<>();

    @GetMapping("/events")
    public SseEmitter stream() {
        SseEmitter emitter = new SseEmitter(Long.MAX_VALUE);
        emitterList.add(emitter);

        emitter.onCompletion(() -> emitterList.remove(emitter));
        emitter.onTimeout(() -> emitterList.remove(emitter));

        return emitter;
    }

    public void sendEvent(List<Vehicle> data) {
        List<SseEmitter> deadEmitters = new ArrayList<>();
        emitterList.forEach(emitter -> {
            try {
                emitter.send(SseEmitter.event()
                        .name("vehicles-update")
                        .data(data));
                log.info(emitter.toString());
            } catch (IOException e) {
                deadEmitters.add(emitter);
            }
        });
        emitterList.removeAll(deadEmitters);
    }
}
