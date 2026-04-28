# 校园智能报修系统

基于 Vue 3 + Express + SQLite 构建的校园智能报修系统。

## 功能特性

### 用户模块
- 用户注册/登录
- 用户信息管理
- JWT令牌认证

### 报修模块
- 提交报修申请（标题、分类、位置、优先级、描述）
- 查看个人报修列表
- 报修状态追踪（待处理、处理中、已完成、已取消）
- 报修详情查看

### 管理员模块
- 查看所有报修记录
- 修改报修状态
- 用户管理（查看、删除用户）
- 统计报表（状态分布、分类统计）

## 技术栈

### 前端
- Vue 3 + Vite
- Vue Router
- Tailwind CSS 3
- Axios

### 后端
- Node.js + Express
- TypeScript
- SQLite（数据库）
- JWT（身份认证）
- bcryptjs（密码加密）

## 项目结构

```
├── backend/                    # 后端项目
│   ├── src/
│   │   ├── controllers/        # 控制器
│   │   ├── middleware/         # 中间件
│   │   ├── routes/             # 路由
│   │   ├── app.ts              # 应用入口
│   │   └── database.ts         # 数据库初始化
│   └── package.json
└── frontend/                   # 前端项目
    ├── src/
    │   ├── api/                # API接口封装
    │   ├── router/             # 路由配置
    │   ├── views/              # 页面组件
    │   ├── App.vue
    │   └── main.js
    └── package.json
```

## 快速开始

### 安装依赖

```bash
# 后端
cd backend
npm install

# 前端
cd frontend
npm install
```

### 启动服务

```bash
# 后端（端口：3000）
cd backend
npm run build
npm start

# 前端（端口：5173）
cd frontend
npm run dev
```

## 访问地址

- **前端页面**: http://localhost:5173
- **后端API**: http://localhost:3000

## 默认管理员账号

- 用户名：`admin`
- 密码：`admin123`

## API接口

### 用户接口
- `POST /api/users/register` - 用户注册
- `POST /api/users/login` - 用户登录
- `GET /api/users/profile` - 获取用户信息
- `GET /api/users` - 获取所有用户（管理员）
- `PUT /api/users/:id` - 更新用户信息（管理员）
- `DELETE /api/users/:id` - 删除用户（管理员）

### 报修接口
- `POST /api/reports` - 提交报修申请
- `GET /api/reports` - 获取报修列表
- `GET /api/reports/:id` - 获取报修详情
- `PUT /api/reports/:id` - 更新报修信息
- `DELETE /api/reports/:id` - 删除报修记录
- `GET /api/reports/stats` - 获取统计数据（管理员）

## 数据库结构

### users 表
| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER | 主键，自增 |
| username | TEXT | 用户名，唯一 |
| password | TEXT | 密码（加密） |
| name | TEXT | 姓名 |
| phone | TEXT | 联系电话 |
| role | TEXT | 角色（student/admin/maintenance） |
| created_at | TIMESTAMP | 创建时间 |

### reports 表
| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER | 主键，自增 |
| user_id | INTEGER | 报修人ID |
| title | TEXT | 报修标题 |
| description | TEXT | 故障描述 |
| location | TEXT | 详细位置 |
| category | TEXT | 故障分类 |
| priority | TEXT | 优先级（high/medium/low） |
| status | TEXT | 状态（pending/processing/completed/cancelled） |
| images | TEXT | 图片（JSON格式） |
| created_at | TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | 更新时间 |
| assigned_to | INTEGER | 处理人ID |

## License

MIT License
