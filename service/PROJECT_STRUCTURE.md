# 项目结构说明

## 包结构

```
com.example/
├── ServiceApplication.java          # Spring Boot 主应用类
│
├── entity/                           # 实体层（对应数据库表）
│   ├── User.java                    # 用户实体
│   ├── Fruit.java                   # 水果实体
│   ├── Cart.java                    # 购物车实体
│   ├── Order.java                   # 订单实体
│   ├── OrderDetail.java             # 订单详情实体
│   └── Admin.java                   # 管理员实体
│
├── repository/                       # 数据访问层（DAO层）
│   ├── UserRepository.java
│   ├── FruitRepository.java
│   ├── CartRepository.java
│   ├── OrderRepository.java
│   ├── OrderDetailRepository.java
│   └── AdminRepository.java
│
├── service/                          # 服务层接口
│   ├── UserService.java
│   ├── FruitService.java
│   ├── CartService.java
│   ├── OrderService.java
│   └── AdminService.java
│
├── service/impl/                     # 服务层实现
│   ├── UserServiceImpl.java
│   ├── FruitServiceImpl.java
│   ├── CartServiceImpl.java
│   ├── OrderServiceImpl.java
│   └── AdminServiceImpl.java
│
├── controller/                       # 控制层（REST API）
│   ├── UserController.java
│   ├── FruitController.java
│   ├── CartController.java
│   ├── OrderController.java
│   └── AdminController.java
│
├── common/                           # 公共类
│   ├── Result.java                  # 统一响应格式
│   └── GlobalExceptionHandler.java  # 全局异常处理
│
└── config/                          # 配置类
    └── CorsConfig.java              # 跨域配置
```

## 功能模块

### 1. 用户管理模块
- 用户注册
- 用户登录
- 用户信息查询
- 用户信息更新

### 2. 水果管理模块
- 水果列表查询（支持分类查询）
- 水果详情查询
- 管理员：添加水果
- 管理员：更新水果信息
- 管理员：删除水果
- 管理员：上下架水果

### 3. 购物车模块
- 查看购物车
- 添加商品到购物车
- 更新购物车商品数量
- 删除购物车商品
- 清空购物车

### 4. 订单管理模块
- 创建订单（从购物车生成）
- 查询用户订单列表
- 管理员：查询所有订单
- 管理员：更新订单状态

### 5. 管理员模块
- 管理员登录
- 管理员信息查询

## 技术栈
- Spring Boot 3.x
- Spring Data JPA
- MySQL 8.0
- Maven

## 数据库配置
配置文件：`src/main/resources/application.properties`
- 数据库：fruit_order
- 端口：8080
- JPA自动建表：update模式

