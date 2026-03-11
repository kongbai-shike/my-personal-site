package com.personal.digitalgarden.controller;

import com.personal.digitalgarden.model.Video;
import com.personal.digitalgarden.repository.VideoRepository;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/videos")
@RequiredArgsConstructor
@CrossOrigin
public class VideoController {

    private final VideoRepository repository;

    @GetMapping
    public List<Video> getAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Video> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Video create(@RequestBody Video video) {
        return repository.save(video);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Video> update(@PathVariable Long id, @RequestBody Video updated) {
        return repository.findById(id)
                .map(existing -> {
                    existing.setTitle(updated.getTitle());
                    existing.setAuthor(updated.getAuthor());
                    existing.setCoverImage(updated.getCoverImage());
                    existing.setDuration(updated.getDuration());
                    existing.setBilibiliUrl(updated.getBilibiliUrl());
                    return ResponseEntity.ok(repository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/fetch-from-bilibili")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<VideoInfoResponse> fetchFromBilibili(@RequestBody BilibiliRequest request) {
        VideoInfoResponse resp = new VideoInfoResponse();
        resp.setTitle("占位标题（后续可接入 B 站 API）");
        resp.setAuthor("未知作者");
        resp.setDuration("00:00");
        resp.setCoverImage(null);
        resp.setBilibiliUrl(request.getUrl());
        return ResponseEntity.ok(resp);
    }

    @Data
    public static class BilibiliRequest {
        private String url;
    }

    @Data
    public static class VideoInfoResponse {
        private String title;
        private String author;
        private String coverImage;
        private String duration;
        private String bilibiliUrl;
    }
}

