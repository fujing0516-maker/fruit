package com.example.service.impl;

import com.example.entity.Admin;
import com.example.repository.AdminRepository;
import com.example.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Service
public class AdminServiceImpl implements AdminService {

    @Autowired
    private AdminRepository adminRepository;

    @Override
    public Map<String, Object> login(String username, String password) {
        Admin admin = adminRepository.findByUsername(username);
        Map<String, Object> result = new HashMap<>();
        if (admin != null && admin.getPassword().equals(password)) {
            admin.setUpdate_time(new Date());
            adminRepository.save(admin);
            result.put("code", 200);
            result.put("msg", "登录成功");
            result.put("data", admin);
        } else {
            result.put("code", 400);
            result.put("msg", "用户名或密码错误");
        }
        return result;
    }

    @Override
    public Admin getAdminById(Integer id) {
        return adminRepository.findById(id).orElse(null);
    }
}

