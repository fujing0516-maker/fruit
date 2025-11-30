package com.example.repository;

import com.example.entity.Fruit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface FruitRepository extends JpaRepository<Fruit, Integer> {
    List<Fruit> findByCategory(String category);
    
    @Query("SELECT f FROM Fruit f WHERE f.is_available = :isAvailable")
    List<Fruit> findByIsAvailable(@Param("isAvailable") Integer isAvailable);
}

