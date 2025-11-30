package com.example.controller;

import com.example.common.Result;
import com.example.entity.Fruit;
import com.example.service.FruitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fruit")
public class FruitController {

    @Autowired
    private FruitService fruitService;

    @GetMapping("/list")
    public Result<List<Fruit>> getAllFruit() {
        return Result.success(fruitService.getAllFruits());
    }

    @GetMapping("/category/{category}")
    public Result<List<Fruit>> getFruitsByCategory(@PathVariable String category) {
        return Result.success(fruitService.getFruitsByCategory(category));
    }

    @GetMapping("/{id}")
    public Result<Fruit> getFruitById(@PathVariable("id") Integer id) {
        Fruit fruit = fruitService.getFruitById(id);
        if (fruit == null) {
            return Result.error("水果不存在");
        }
        return Result.success(fruit);
    }

    // 管理员功能
    @GetMapping("/admin/list")
    public Result<List<Fruit>> getAllFruitsForAdmin() {
        return Result.success(fruitService.getAllFruitsForAdmin());
    }

    @PostMapping("/admin/add")
    public Result<Fruit> addFruit(@RequestBody Fruit fruit) {
        return Result.success("添加成功", fruitService.addFruit(fruit));
    }

    @PutMapping("/admin/{id}")
    public Result<Fruit> updateFruit(@PathVariable Integer id, @RequestBody Fruit fruit) {
        return Result.success("更新成功", fruitService.updateFruit(id, fruit));
    }

    @DeleteMapping("/admin/{id}")
    public Result<String> deleteFruit(@PathVariable Integer id) {
        fruitService.deleteFruit(id);
        return Result.success("删除成功");
    }

    @PutMapping("/admin/{id}/status")
    public Result<String> updateFruitStatus(@PathVariable Integer id, @RequestParam Integer isAvailable) {
        fruitService.updateFruitStatus(id, isAvailable);
        return Result.success("状态更新成功");
    }
}

