package com.personal.digitalgarden.repository;

import com.personal.digitalgarden.model.Game;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GameRepository extends JpaRepository<Game, Long> {
}

