package com.personal.digitalgarden.controller;

import com.personal.digitalgarden.model.Novel;
import com.personal.digitalgarden.repository.NovelRepository;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/novels")
@RequiredArgsConstructor
@CrossOrigin
public class NovelController {

    private final NovelRepository repository;

    @GetMapping
    public List<Novel> getAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Novel> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Novel create(@RequestBody Novel novel) {
        return repository.save(novel);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Novel> update(@PathVariable Long id, @RequestBody Novel updated) {
        return repository.findById(id)
                .map(existing -> {
                    existing.setTitle(updated.getTitle());
                    existing.setAuthor(updated.getAuthor());
                    existing.setCoverImage(updated.getCoverImage());
                    existing.setDescription(updated.getDescription());
                    existing.setDownloadUrl(updated.getDownloadUrl());
                    existing.setChapters(updated.getChapters());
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

    @GetMapping("/{id}/chapters/{chapterId}")
    public ResponseEntity<ChapterDto> getChapter(@PathVariable Long id, @PathVariable String chapterId) {
        return ResponseEntity.status(501).build();
    }

    @Data
    public static class ChapterDto {
        private String id;
        private String title;
        private String content;
    }
}

