package com.example.service.impl;

import com.example.entity.User;
import com.example.repository.UserRepository;
import com.example.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public Map<String, Object> register(User user) {
        Map<String, Object> result = new HashMap<>();
        if (userRepository.findByUsername(user.getUsername()) != null) {
            result.put("code", 400);
            result.put("msg", "用户名已存在");
            return result;
        }
        if (userRepository.findByPhone(user.getPhone()) != null) {
            result.put("code", 400);
            result.put("msg", "手机号已被注册");
            return result;
        }
        user.setCreate_time(new Date());
        user.setUpdate_time(new Date());
        userRepository.save(user);
        result.put("code", 200);
        result.put("msg", "注册成功");
        return result;
    }

    @Override
    public Map<String, Object> login(String username, String password) {
        User u = userRepository.findByUsername(username);
        Map<String, Object> result = new HashMap<>();
        if (u != null && u.getPassword().equals(password)) {
            result.put("code", 200);
            result.put("msg", "登录成功");
            result.put("data", u);
        } else {
            result.put("code", 400);
            result.put("msg", "用户名或密码错误");
        }
        return result;
    }

    @Override
    public User getUserById(Integer id) {
        return userRepository.findById(id).orElse(null);
    }

    @Override
    public Map<String, Object> updateUser(Integer id, User user) {
        Optional<User> optionalUser = userRepository.findById(id);
        Map<String, Object> res = new HashMap<>();
        if (!optionalUser.isPresent()) {
            res.put("code", 400);
            res.put("msg", "用户不存在");
            return res;
        }
        User origin = optionalUser.get();
        if (user.getNickname() != null) origin.setNickname(user.getNickname());
        if (user.getPhone() != null) origin.setPhone(user.getPhone());
        if (user.getEmail() != null) origin.setEmail(user.getEmail());
        if (user.getAddress() != null) origin.setAddress(user.getAddress());
        origin.setUpdate_time(new Date());
        userRepository.save(origin);
        res.put("code", 200);
        res.put("msg", "更新成功");
        res.put("data", origin);
        return res;
    }
}

