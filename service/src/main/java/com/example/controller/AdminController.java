package com.example.controller;

import com.example.common.Result;
import com.example.entity.Admin;
import com.example.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @PostMapping("/login")
    public Result<Object> login(@RequestBody Map<String, String> body) {
        String username = body.get("username");
        String password = body.get("password");
        Map<String, Object> result = adminService.login(username, password);
        Integer code = (Integer) result.get("code");
        if (code == 200) {
            return Result.success((String) result.get("msg"), result.get("data"));
        }
        return Result.error(code, (String) result.get("msg"));
    }

    @GetMapping("/{id}")
    public Result<Admin> getAdminById(@PathVariable("id") Integer id) {
        Admin admin = adminService.getAdminById(id);
        if (admin == null) {
            return Result.error("管理员不存在");
        }
        return Result.success(admin);
    }
}

