package com.personal.digitalgarden.repository;

import com.personal.digitalgarden.model.Video;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VideoRepository extends JpaRepository<Video, Long> {
}

