package com.example.service;

import com.example.entity.Order;
import java.util.List;
import java.util.Map;

public interface OrderService {
    Map<String, Object> createOrder(Map<String, Object> req);
    List<Order> getUserOrders(Integer userId);
    List<Order> getAllOrders();
    Map<String, Object> updateOrderStatus(Integer orderId, String status);
}
