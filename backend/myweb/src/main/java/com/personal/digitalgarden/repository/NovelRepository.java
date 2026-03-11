package com.personal.digitalgarden.repository;

import com.personal.digitalgarden.model.Novel;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NovelRepository extends JpaRepository<Novel, Long> {
}

