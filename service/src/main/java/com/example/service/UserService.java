package com.example.service;

import com.example.entity.User;
import java.util.Map;

public interface UserService {
    Map<String, Object> register(User user);
    Map<String, Object> login(String username, String password);
    User getUserById(Integer id);
    Map<String, Object> updateUser(Integer id, User user);
}

