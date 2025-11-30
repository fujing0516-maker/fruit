package com.example.service.impl;

import com.example.entity.Fruit;
import com.example.repository.FruitRepository;
import com.example.service.FruitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.List;

@Service
public class FruitServiceImpl implements FruitService {

    @Autowired
    private FruitRepository fruitRepository;

    @Override
    public List<Fruit> getAllFruits() {
        return fruitRepository.findByIsAvailable(1);
    }

    @Override
    public List<Fruit> getAllFruitsForAdmin() {
        return fruitRepository.findAll();
    }

    @Override
    public List<Fruit> getFruitsByCategory(String category) {
        return fruitRepository.findByCategory(category);
    }

    @Override
    public Fruit getFruitById(Integer id) {
        return fruitRepository.findById(id).orElse(null);
    }

    @Override
    @Transactional
    public Fruit addFruit(Fruit fruit) {
        fruit.setCreate_time(new Date());
        fruit.setUpdate_time(new Date());
        if (fruit.getIs_available() == null) {
            fruit.setIs_available(1);
        }
        return fruitRepository.save(fruit);
    }

    @Override
    @Transactional
    public Fruit updateFruit(Integer id, Fruit fruit) {
        Fruit existingFruit = fruitRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("水果不存在"));
        existingFruit.setName(fruit.getName());
        if (fruit.getTitle() != null) {
            existingFruit.setTitle(fruit.getTitle());
        }
        existingFruit.setPrice(fruit.getPrice());
        existingFruit.setWeight(fruit.getWeight());
        existingFruit.setOrigin(fruit.getOrigin());
        existingFruit.setDescription(fruit.getDescription());
        existingFruit.setImage_url(fruit.getImage_url());
        existingFruit.setCategory(fruit.getCategory());
        existingFruit.setStock(fruit.getStock());
        existingFruit.setUpdate_time(new Date());
        return fruitRepository.save(existingFruit);
    }

    @Override
    @Transactional
    public void deleteFruit(Integer id) {
        fruitRepository.deleteById(id);
    }

    @Override
    @Transactional
    public void updateFruitStatus(Integer id, Integer isAvailable) {
        Fruit fruit = fruitRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("水果不存在"));
        fruit.setIs_available(isAvailable);
        fruit.setUpdate_time(new Date());
        fruitRepository.save(fruit);
    }
}

