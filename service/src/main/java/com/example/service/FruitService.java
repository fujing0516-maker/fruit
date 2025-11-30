package com.example.service;

import com.example.entity.Fruit;
import java.util.List;

public interface FruitService {
    List<Fruit> getAllFruits();
    List<Fruit> getAllFruitsForAdmin(); // 管理员获取所有水果（包括下架的）
    List<Fruit> getFruitsByCategory(String category);
    Fruit getFruitById(Integer id);
    Fruit addFruit(Fruit fruit);
    Fruit updateFruit(Integer id, Fruit fruit);
    void deleteFruit(Integer id);
    void updateFruitStatus(Integer id, Integer isAvailable);
}
