package com.example.service;

import com.example.entity.Cart;
import java.util.List;
import java.util.Map;

public interface CartService {
    List<Map<String, Object>> getCartByUser(Integer userId);
    String addToCart(Cart cart);
    String updateCart(Cart cart);
    String deleteCart(Integer cartId);
    String clearCart(Integer userId);
}

