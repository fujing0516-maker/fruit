package com.example.service.impl;

import com.example.entity.Cart;
import com.example.entity.Fruit;
import com.example.repository.CartRepository;
import com.example.repository.FruitRepository;
import com.example.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class CartServiceImpl implements CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private FruitRepository fruitRepository;

    @Override
    public List<Map<String, Object>> getCartByUser(Integer userId) {
        List<Cart> cartList = cartRepository.findByUserId(userId);
        List<Map<String, Object>> result = new ArrayList<>();
        for (Cart cart : cartList) {
            Map<String, Object> map = new HashMap<>();
            map.put("cartId", cart.getCartId());
            map.put("fruitId", cart.getFruitId());
            map.put("quantity", cart.getQuantity());
            Optional<Fruit> fruit = fruitRepository.findById(cart.getFruitId());
            fruit.ifPresent(value -> {
                map.put("name", value.getName());
                map.put("price", value.getPrice());
                map.put("image_url", value.getImage_url());
            });
            result.add(map);
        }
        return result;
    }

    @Override
    public String addToCart(Cart cart) {
        List<Cart> exist = cartRepository.findByUserId(cart.getUserId());
        for (Cart c : exist) {
            if (c.getFruitId().equals(cart.getFruitId())) {
                c.setQuantity(c.getQuantity() + cart.getQuantity());
                cartRepository.save(c);
                return "ok";
            }
        }
        cart.setAddTime(new Date());
        cartRepository.save(cart);
        return "ok";
    }

    @Override
    public String updateCart(Cart cart) {
        Optional<Cart> c = cartRepository.findById(cart.getCartId());
        if (c.isPresent()) {
            Cart cc = c.get();
            cc.setQuantity(cart.getQuantity());
            cartRepository.save(cc);
            return "ok";
        }
        return "not found";
    }

    @Override
    public String deleteCart(Integer cartId) {
        cartRepository.deleteById(cartId);
        return "ok";
    }

    @Override
    public String clearCart(Integer userId) {
        cartRepository.deleteByUserId(userId);
        return "ok";
    }
}

