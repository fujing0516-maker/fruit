package com.example.controller;

import com.example.common.Result;
import com.example.entity.Cart;
import com.example.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
public class CartController {
    
    @Autowired
    private CartService cartService;

    @GetMapping("/list")
    public Result<List<Map<String, Object>>> getCartByUser(@RequestParam Integer userId) {
        return Result.success(cartService.getCartByUser(userId));
    }

    @PostMapping("/add")
    public Result<String> addToCart(@RequestBody Cart cart) {
        String result = cartService.addToCart(cart);
        if ("ok".equals(result)) {
            return Result.success("添加成功");
        }
        return Result.error(result);
    }

    @PutMapping("/update")
    public Result<String> updateCart(@RequestBody Cart cart) {
        String result = cartService.updateCart(cart);
        if ("ok".equals(result)) {
            return Result.success("更新成功");
        }
        return Result.error(result);
    }

    @DeleteMapping("/delete")
    public Result<String> deleteCart(@RequestParam Integer cartId) {
        cartService.deleteCart(cartId);
        return Result.success("删除成功");
    }

    @DeleteMapping("/clear")
    public Result<String> clearCart(@RequestParam Integer userId) {
        cartService.clearCart(userId);
        return Result.success("清空成功");
    }
}

