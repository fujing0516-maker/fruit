package com.example.controller;

import com.example.common.Result;
import com.example.entity.User;
import com.example.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public Result<Object> register(@RequestBody User user) {
        Map<String, Object> result = userService.register(user);
        Integer code = (Integer) result.get("code");
        if (code == 200) {
            return Result.success((String) result.get("msg"), result.get("data"));
        }
        return Result.error(code, (String) result.get("msg"));
    }

    @PostMapping("/login")
    public Result<Object> login(@RequestBody Map<String, String> body) {
        String username = body.get("username");
        String password = body.get("password");
        Map<String, Object> result = userService.login(username, password);
        Integer code = (Integer) result.get("code");
        if (code == 200) {
            return Result.success((String) result.get("msg"), result.get("data"));
        }
        return Result.error(code, (String) result.get("msg"));
    }

    @GetMapping("/{id}")
    public Result<User> getUser(@PathVariable("id") Integer id) {
        User user = userService.getUserById(id);
        if (user == null) {
            return Result.error("用户不存在");
        }
        return Result.success(user);
    }

    @PutMapping("/{id}")
    public Result<Object> updateUser(@PathVariable("id") Integer id, @RequestBody User user) {
        Map<String, Object> result = userService.updateUser(id, user);
        Integer code = (Integer) result.get("code");
        if (code == 200) {
            return Result.success((String) result.get("msg"), result.get("data"));
        }
        return Result.error(code, (String) result.get("msg"));
    }
}

