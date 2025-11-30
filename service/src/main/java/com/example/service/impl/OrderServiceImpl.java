package com.example.service.impl;

import com.example.entity.*;
import com.example.repository.*;
import com.example.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderDetailRepository orderDetailRepository;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private FruitRepository fruitRepository;

    @Override
    @Transactional
    public Map<String, Object> createOrder(Map<String, Object> req) {
        Integer userId = (Integer) req.get("userId");
        String address = (String) req.get("address");
        String phone = (String) req.get("phone");
        String paymentMethod = (String) req.get("paymentMethod");
        List<Cart> cartList = cartRepository.findByUserId(userId);
        if (cartList == null || cartList.isEmpty()) {
            return Map.of("code", 400, "msg", "购物车为空");
        }
        // 先验证库存并计算总价
        double total = 0.0;
        for (Cart c : cartList) {
            Optional<Fruit> fruitOpt = fruitRepository.findById(c.getFruitId());
            if (fruitOpt.isEmpty()) {
                return Map.of("code", 400, "msg", "商品不存在");
            }
            Fruit fruit = fruitOpt.get();
            if (fruit.getStock() < c.getQuantity()) {
                return Map.of("code", 400, "msg", "商品" + fruit.getName() + "库存不足");
            }
            // 计算总价
            total += fruit.getPrice() * c.getQuantity();
        }
        
        // 构造订单（先设置总价）
        Order order = new Order();
        order.setUserId(userId);
        order.setTotalPrice(total);  // 先设置总价
        order.setOrderStatus("已支付");
        order.setPaymentMethod(paymentMethod == null ? "未知" : paymentMethod);
        order.setAddress(address == null ? "" : address);
        order.setPhone(phone == null ? "" : phone);
        order.setCreateTime(new Date());
        order.setUpdateTime(new Date());
        order.setPayTime(new Date());
        orderRepository.save(order);
        
        // 构造订单明细并扣减库存
        for (Cart c : cartList) {
            Optional<Fruit> fruitOpt = fruitRepository.findById(c.getFruitId());
            Fruit fruit = fruitOpt.get();
            OrderDetail d = new OrderDetail();
            d.setOrderId(order.getOrderId());
            d.setFruitId(fruit.getFruit_id());
            d.setFruitName(fruit.getName());
            d.setPrice(fruit.getPrice());
            d.setQuantity(c.getQuantity());
            d.setTotalPrice(fruit.getPrice() * c.getQuantity());
            orderDetailRepository.save(d);
            // 扣减库存
            fruit.setStock(fruit.getStock() - c.getQuantity());
            fruitRepository.save(fruit);
        }
        // 清空购物车
        cartRepository.deleteByUserId(userId);
        return Map.of("code", 200, "order_id", order.getOrderId());
    }

    @Override
    public List<Order> getUserOrders(Integer userId) {
        return orderRepository.findByUserId(userId);
    }

    @Override
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    @Override
    public Map<String, Object> updateOrderStatus(Integer orderId, String status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("订单不存在"));
        order.setOrderStatus(status);
        order.setUpdateTime(new Date());
        orderRepository.save(order);
        return Map.of("code", 200, "msg", "订单状态更新成功");
    }
}

