package com.personal.digitalgarden.controller;

import com.personal.digitalgarden.model.CodeProject;
import com.personal.digitalgarden.repository.CodeProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/code-projects")
@RequiredArgsConstructor
@CrossOrigin
public class CodeProjectController {

    private final CodeProjectRepository repository;

    @GetMapping
    public List<CodeProject> getAll(@RequestParam(value = "language", required = false) String language) {
        if (language != null && !language.isBlank()) {
            return repository.findByLanguageIgnoreCase(language);
        }
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<CodeProject> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public CodeProject create(@RequestBody CodeProject codeProject) {
        return repository.save(codeProject);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CodeProject> update(@PathVariable Long id, @RequestBody CodeProject updated) {
        return repository.findById(id)
                .map(existing -> {
                    existing.setName(updated.getName());
                    existing.setDescription(updated.getDescription());
                    existing.setGithubUrl(updated.getGithubUrl());
                    existing.setVercelUrl(updated.getVercelUrl());
                    existing.setLanguage(updated.getLanguage());
                    existing.setCoverImage(updated.getCoverImage());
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
}

