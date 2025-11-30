# 校园水果点单系统 API 文档

## 基础信息
- 基础URL: `http://localhost:8080/api`
- 统一响应格式: `Result<T>`
  ```json
  {
    "code": 200,
    "msg": "操作成功",
    "data": {}
  }
  ```

## 测试工具
可以使用以下工具测试接口：
- **curl** (命令行工具)
- **Postman** (图形化工具)
- **浏览器** (仅限 GET 请求)

---

## 一、用户相关接口

### 1. 用户注册
- **URL**: `/api/user/register`
- **方法**: `POST`
- **请求体**:
  ```json
  {
    "username": "user123",
    "password": "123456",
    "phone": "13800138000",
    "email": "user@example.com",
    "address": "北京市海淀区",
    "nickname": "水果爱好者"
  }
  ```
- **测试命令**:
  ```bash
  curl -X POST http://localhost:8080/api/user/register \
    -H "Content-Type: application/json" \
    -d '{
      "username": "user123",
      "password": "123456",
      "phone": "13800138000",
      "email": "user@example.com",
      "address": "北京市海淀区",
      "nickname": "水果爱好者"
    }'
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "注册成功",
    "data": {
      "user_id": 1,
      "username": "user123",
      "phone": "13800138000",
      "email": "user@example.com",
      "address": "北京市海淀区",
      "nickname": "水果爱好者"
    }
  }
  ```
- **失败响应示例**:
  ```json
  {
    "code": 400,
    "msg": "用户名已存在",
    "data": null
  }
  ```

### 2. 用户登录
- **URL**: `/api/user/login`
- **方法**: `POST`
- **请求体**:
  ```json
  {
    "username": "user123",
    "password": "123456"
  }
  ```
- **测试命令**:
  ```bash
  curl -X POST http://localhost:8080/api/user/login \
    -H "Content-Type: application/json" \
    -d '{
      "username": "user123",
      "password": "123456"
    }'
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "登录成功",
    "data": {
      "user_id": 1,
      "username": "user123",
      "nickname": "水果爱好者"
    }
  }
  ```
- **失败响应示例**:
  ```json
  {
    "code": 400,
    "msg": "用户名或密码错误",
    "data": null
  }
  ```

### 3. 获取用户信息
- **URL**: `/api/user/{id}`
- **方法**: `GET`
- **测试命令**:
  ```bash
  curl -X GET http://localhost:8080/api/user/1
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "操作成功",
    "data": {
      "user_id": 1,
      "username": "user123",
      "phone": "13800138000",
      "email": "user@example.com",
      "address": "北京市海淀区",
      "nickname": "水果爱好者",
      "create_time": "2025-11-30T10:00:00",
      "update_time": "2025-11-30T10:00:00"
    }
  }
  ```

### 4. 更新用户信息
- **URL**: `/api/user/{id}`
- **方法**: `PUT`
- **请求体**: 同注册接口（部分字段可选）
  ```json
  {
    "nickname": "新昵称",
    "email": "newemail@example.com",
    "address": "新地址"
  }
  ```
- **测试命令**:
  ```bash
  curl -X PUT http://localhost:8080/api/user/1 \
    -H "Content-Type: application/json" \
    -d '{
      "nickname": "新昵称",
      "email": "newemail@example.com",
      "address": "新地址"
    }'
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "更新成功",
    "data": {
      "user_id": 1,
      "username": "user123",
      "nickname": "新昵称",
      "email": "newemail@example.com",
      "address": "新地址"
    }
  }
  ```

## 二、水果相关接口

### 1. 获取所有水果列表
- **URL**: `/api/fruit/list`
- **方法**: `GET`
- **说明**: 只返回已上架的水果
- **测试命令**:
  ```bash
  curl -X GET http://localhost:8080/api/fruit/list
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "操作成功",
    "data": [
      {
        "fruit_id": 1,
        "name": "苹果",
        "title": "新鲜红富士苹果",
        "price": 8.5,
        "weight": 1.0,
        "origin": "山东",
        "description": "新鲜苹果",
        "image_url": "https://example.com/apple.jpg",
        "category": "时令水果",
        "stock": 100,
        "is_available": 1
      }
    ]
  }
  ```

### 2. 按分类获取水果
- **URL**: `/api/fruit/category/{category}`
- **方法**: `GET`
- **参数**: category (如: 时令水果、进口水果等)
- **测试命令**:
  ```bash
  curl -X GET http://localhost:8080/api/fruit/category/时令水果
  ```
- **成功响应示例**: 同获取所有水果列表

### 3. 获取水果详情
- **URL**: `/api/fruit/{id}`
- **方法**: `GET`
- **测试命令**:
  ```bash
  curl -X GET http://localhost:8080/api/fruit/1
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "操作成功",
    "data": {
      "fruit_id": 1,
      "name": "苹果",
      "price": 8.5,
      "weight": 1.0,
      "origin": "山东",
      "description": "新鲜苹果",
      "image_url": "https://example.com/apple.jpg",
      "category": "时令水果",
      "stock": 100,
      "is_available": 1
    }
  }
  ```

### 4. 管理员-添加水果
- **URL**: `/api/fruit/admin/add`
- **方法**: `POST`
- **请求体**:
  ```json
  {
    "name": "苹果",
    "title": "新鲜红富士苹果",
    "price": 8.5,
    "weight": 1.0,
    "origin": "山东",
    "description": "新鲜苹果",
    "image_url": "https://example.com/apple.jpg",
    "category": "时令水果",
    "stock": 100,
    "is_available": 1
  }
  ```
- **测试命令**:
  ```bash
  curl -X POST http://localhost:8080/api/fruit/admin/add \
    -H "Content-Type: application/json" \
    -d '{
      "name": "苹果",
      "title": "新鲜红富士苹果",
      "price": 8.5,
      "weight": 1.0,
      "origin": "山东",
      "description": "新鲜苹果",
      "image_url": "https://example.com/apple.jpg",
      "category": "时令水果",
      "stock": 100,
      "is_available": 1
    }'
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "添加成功",
    "data": {
      "fruit_id": 1,
      "name": "苹果",
      "price": 8.5,
      "weight": 1.0,
      "origin": "山东",
      "description": "新鲜苹果",
      "image_url": "https://example.com/apple.jpg",
      "category": "时令水果",
      "stock": 100,
      "is_available": 1
    }
  }
  ```

### 5. 管理员-更新水果
- **URL**: `/api/fruit/admin/{id}`
- **方法**: `PUT`
- **请求体**: Fruit对象（字段可选）
  ```json
  {
    "name": "红富士苹果",
    "title": "优质红富士苹果",
    "price": 9.5,
    "stock": 150
  }
  ```
- **测试命令**:
  ```bash
  curl -X PUT http://localhost:8080/api/fruit/admin/1 \
    -H "Content-Type: application/json" \
    -d '{
      "name": "红富士苹果",
      "price": 9.5,
      "stock": 150
    }'
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "更新成功",
    "data": {
      "fruit_id": 1,
      "name": "红富士苹果",
      "price": 9.5,
      "stock": 150
    }
  }
  ```

### 6. 管理员-删除水果
- **URL**: `/api/fruit/admin/{id}`
- **方法**: `DELETE`
- **测试命令**:
  ```bash
  curl -X DELETE http://localhost:8080/api/fruit/admin/1
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "删除成功",
    "data": null
  }
  ```

### 7. 管理员-上下架水果
- **URL**: `/api/fruit/admin/{id}/status`
- **方法**: `PUT`
- **参数**: `isAvailable` (1:上架, 0:下架)
- **测试命令**:
  ```bash
  curl -X PUT "http://localhost:8080/api/fruit/admin/1/status?isAvailable=0"
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "状态更新成功",
    "data": null
  }
  ```

## 三、购物车相关接口

### 1. 获取购物车列表
- **URL**: `/api/cart/list?userId={userId}`
- **方法**: `GET`
- **测试命令**:
  ```bash
  curl -X GET "http://localhost:8080/api/cart/list?userId=1"
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "操作成功",
    "data": [
      {
        "cartId": 1,
        "userId": 1,
        "fruitId": 1,
        "fruitName": "苹果",
        "price": 8.5,
        "quantity": 2,
        "totalPrice": 17.0
      }
    ]
  }
  ```

### 2. 添加到购物车
- **URL**: `/api/cart/add`
- **方法**: `POST`
- **请求体**:
  ```json
  {
    "userId": 1,
    "fruitId": 1,
    "quantity": 2
  }
  ```
- **测试命令**:
  ```bash
  curl -X POST http://localhost:8080/api/cart/add \
    -H "Content-Type: application/json" \
    -d '{
      "userId": 1,
      "fruitId": 1,
      "quantity": 2
    }'
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "添加成功",
    "data": null
  }
  ```

### 3. 更新购物车商品数量
- **URL**: `/api/cart/update`
- **方法**: `PUT`
- **请求体**:
  ```json
  {
    "cartId": 1,
    "quantity": 3
  }
  ```
- **测试命令**:
  ```bash
  curl -X PUT http://localhost:8080/api/cart/update \
    -H "Content-Type: application/json" \
    -d '{
      "cartId": 1,
      "quantity": 3
    }'
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "更新成功",
    "data": null
  }
  ```

### 4. 删除购物车商品
- **URL**: `/api/cart/delete?cartId={cartId}`
- **方法**: `DELETE`
- **测试命令**:
  ```bash
  curl -X DELETE "http://localhost:8080/api/cart/delete?cartId=1"
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "删除成功",
    "data": null
  }
  ```

### 5. 清空购物车
- **URL**: `/api/cart/clear?userId={userId}`
- **方法**: `DELETE`
- **测试命令**:
  ```bash
  curl -X DELETE "http://localhost:8080/api/cart/clear?userId=1"
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "清空成功",
    "data": null
  }
  ```

## 四、订单相关接口

### 1. 创建订单
- **URL**: `/api/order/create`
- **方法**: `POST`
- **请求体**:
  ```json
  {
    "userId": 1,
    "address": "北京市海淀区中关村",
    "phone": "13800138000",
    "paymentMethod": "微信支付"
  }
  ```
- **测试命令**:
  ```bash
  curl -X POST http://localhost:8080/api/order/create \
    -H "Content-Type: application/json" \
    -d '{
      "userId": 1,
      "address": "北京市海淀区中关村",
      "phone": "13800138000",
      "paymentMethod": "微信支付"
    }'
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "订单创建成功",
    "data": 1
  }
  ```
- **说明**: data 字段返回订单ID

### 2. 获取用户订单列表
- **URL**: `/api/order/list?userId={userId}`
- **方法**: `GET`
- **测试命令**:
  ```bash
  curl -X GET "http://localhost:8080/api/order/list?userId=1"
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "操作成功",
    "data": [
      {
        "orderId": 1,
        "userId": 1,
        "totalPrice": 25.5,
        "orderStatus": "待支付",
        "paymentMethod": "微信支付",
        "address": "北京市海淀区中关村",
        "phone": "13800138000",
        "createTime": "2025-11-30T10:00:00",
        "updateTime": "2025-11-30T10:00:00"
      }
    ]
  }
  ```

### 3. 管理员-获取所有订单
- **URL**: `/api/order/admin/all`
- **方法**: `GET`
- **测试命令**:
  ```bash
  curl -X GET http://localhost:8080/api/order/admin/all
  ```
- **成功响应示例**: 同获取用户订单列表（返回所有订单）

### 4. 管理员-更新订单状态
- **URL**: `/api/order/admin/{id}/status?status={status}`
- **方法**: `PUT`
- **参数**: status (如: 待支付、已支付、已完成、已取消等)
- **测试命令**:
  ```bash
  curl -X PUT "http://localhost:8080/api/order/admin/1/status?status=已支付"
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "订单状态更新成功",
    "data": null
  }
  ```

## 五、管理员相关接口

### 1. 管理员登录
- **URL**: `/api/admin/login`
- **方法**: `POST`
- **请求体**:
  ```json
  {
    "username": "admin",
    "password": "admin123"
  }
  ```
- **测试命令**:
  ```bash
  curl -X POST http://localhost:8080/api/admin/login \
    -H "Content-Type: application/json" \
    -d '{
      "username": "admin",
      "password": "admin123"
    }'
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "登录成功",
    "data": {
      "admin_id": 1,
      "username": "admin",
      "name": "管理员"
    }
  }
  ```
- **失败响应示例**:
  ```json
  {
    "code": 400,
    "msg": "用户名或密码错误",
    "data": null
  }
  ```

### 2. 获取管理员信息
- **URL**: `/api/admin/{id}`
- **方法**: `GET`
- **测试命令**:
  ```bash
  curl -X GET http://localhost:8080/api/admin/1
  ```
- **成功响应示例**:
  ```json
  {
    "code": 200,
    "msg": "操作成功",
    "data": {
      "admin_id": 1,
      "username": "admin",
      "name": "管理员"
    }
  }
  ```

## 响应码说明
- `200`: 操作成功
- `400`: 操作失败（参数错误、业务逻辑错误等）

## 接口测试脚本

### 使用 curl 批量测试（Windows PowerShell）

```powershell
# 1. 用户注册
curl -X POST http://localhost:8080/api/user/register `
  -H "Content-Type: application/json" `
  -d '{\"username\":\"testuser\",\"password\":\"123456\",\"phone\":\"13800138000\",\"email\":\"test@example.com\",\"address\":\"测试地址\",\"nickname\":\"测试用户\"}'

# 2. 用户登录
curl -X POST http://localhost:8080/api/user/login `
  -H "Content-Type: application/json" `
  -d '{\"username\":\"testuser\",\"password\":\"123456\"}'

# 3. 获取水果列表
curl -X GET http://localhost:8080/api/fruit/list

# 4. 添加到购物车
curl -X POST http://localhost:8080/api/cart/add `
  -H "Content-Type: application/json" `
  -d '{\"userId\":1,\"fruitId\":1,\"quantity\":2}'

# 5. 创建订单
curl -X POST http://localhost:8080/api/order/create `
  -H "Content-Type: application/json" `
  -d '{\"userId\":1,\"address\":\"测试地址\",\"phone\":\"13800138000\",\"paymentMethod\":\"微信支付\"}'
```

### 使用 curl 批量测试（Linux/Mac）

```bash
#!/bin/bash
BASE_URL="http://localhost:8080/api"

# 1. 用户注册
echo "测试用户注册..."
curl -X POST ${BASE_URL}/user/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "123456",
    "phone": "13800138000",
    "email": "test@example.com",
    "address": "测试地址",
    "nickname": "测试用户"
  }'

# 2. 用户登录
echo -e "\n测试用户登录..."
curl -X POST ${BASE_URL}/user/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "123456"
  }'

# 3. 获取水果列表
echo -e "\n测试获取水果列表..."
curl -X GET ${BASE_URL}/fruit/list

# 4. 添加到购物车
echo -e "\n测试添加到购物车..."
curl -X POST ${BASE_URL}/cart/add \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "fruitId": 1,
    "quantity": 2
  }'

# 5. 创建订单
echo -e "\n测试创建订单..."
curl -X POST ${BASE_URL}/order/create \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "address": "测试地址",
    "phone": "13800138000",
    "paymentMethod": "微信支付"
  }'
```

## 测试说明

### 快速开始测试

1. **启动应用**
   ```bash
   # 在项目根目录下
   cd service
   mvn spring-boot:run
   # 或使用 IDE 运行 ServiceApplication
   ```

2. **运行测试脚本**
   - **Linux/Mac**: `bash docs/test_api.sh`
   - **Windows PowerShell**: `.\docs\test_api.ps1`

3. **手动测试单个接口**
   ```bash
   # 测试获取水果列表
   curl -X GET http://localhost:8080/api/fruit/list
   ```

### 测试工具推荐

1. **Postman** (推荐)
   - 导入接口集合，方便管理和测试
   - 支持环境变量和测试脚本
   - 下载地址: https://www.postman.com/

2. **curl** (命令行)
   - 适合快速测试和自动化脚本
   - 所有操作系统都支持

3. **浏览器** (仅 GET 请求)
   - 直接在地址栏输入 URL 即可测试

## 注意事项

1. **确保服务已启动**: 测试前请确保 Spring Boot 应用正在运行在 `http://localhost:8080`
2. **数据库连接**: 确保 MySQL 数据库已正确配置并运行
3. **测试顺序**: 建议按照以下顺序测试：
   - 先注册用户
   - 然后登录获取用户ID
   - 添加水果（管理员功能）
   - 添加到购物车
   - 创建订单
4. **数据依赖**: 某些接口需要先有基础数据（如用户、水果等）才能正常测试
5. **中文编码**: 如果使用 curl 测试包含中文的请求，确保终端支持 UTF-8 编码
6. **测试脚本**: 
   - `test_api.sh` 适用于 Linux/Mac
   - `test_api.ps1` 适用于 Windows PowerShell
   - 脚本会自动检查服务状态并测试所有接口

## 常见问题

### Q: 接口返回 404 错误？
A: 检查应用是否正在运行，URL 是否正确

### Q: 接口返回 500 错误？
A: 检查数据库连接和配置，查看应用日志

### Q: 测试脚本无法运行？
A: 
- Linux/Mac: 确保脚本有执行权限 `chmod +x docs/test_api.sh`
- Windows: 确保 PowerShell 执行策略允许运行脚本

### Q: 中文乱码？
A: 确保终端编码为 UTF-8，或在请求头中指定编码

