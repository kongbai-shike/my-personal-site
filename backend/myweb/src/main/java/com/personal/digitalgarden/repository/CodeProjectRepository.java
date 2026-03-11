package com.personal.digitalgarden.repository;

import com.personal.digitalgarden.model.CodeProject;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CodeProjectRepository extends JpaRepository<CodeProject, Long> {

    List<CodeProject> findByLanguageIgnoreCase(String language);
}

