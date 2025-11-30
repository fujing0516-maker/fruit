package com.example.controller;

import com.example.common.Result;
import com.example.entity.Order;
import com.example.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/order")
public class OrderController {
    
    @Autowired
    private OrderService orderService;

    @PostMapping("/create")
    public Result<Object> createOrder(@RequestBody Map<String, Object> req) {
        Map<String, Object> result = orderService.createOrder(req);
        Integer code = (Integer) result.get("code");
        if (code == 200) {
            return Result.success("订单创建成功", result.get("order_id"));
        }
        return Result.error(code, (String) result.get("msg"));
    }

    @GetMapping("/list")
    public Result<List<Order>> userOrders(@RequestParam Integer userId) {
        return Result.success(orderService.getUserOrders(userId));
    }

    // 管理员功能
    @GetMapping("/admin/all")
    public Result<List<Order>> getAllOrders() {
        return Result.success(orderService.getAllOrders());
    }

    @PutMapping("/admin/{id}/status")
    public Result<String> updateOrderStatus(@PathVariable Integer id, @RequestParam String status) {
        Map<String, Object> result = orderService.updateOrderStatus(id, status);
        Integer code = (Integer) result.get("code");
        if (code == 200) {
            return Result.success((String) result.get("msg"));
        }
        return Result.error(code, (String) result.get("msg"));
    }
}

