package com.example.service;

import com.example.entity.Admin;
import java.util.Map;

public interface AdminService {
    Map<String, Object> login(String username, String password);
    Admin getAdminById(Integer id);
}

