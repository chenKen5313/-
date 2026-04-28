"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
exports.login = login;
exports.getUserProfile = getUserProfile;
exports.getAllUsers = getAllUsers;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const database_1 = require("../database");
async function register(req, res) {
    try {
        const { username, password, name, phone } = req.body;
        if (!username || !password || !name) {
            return res.status(400).json({ error: '用户名、密码和姓名是必填项' });
        }
        const db = await (0, database_1.getDatabase)();
        const existingUser = await db.get('SELECT id FROM users WHERE username = ?', [username]);
        if (existingUser) {
            await db.close();
            return res.status(400).json({ error: '用户名已存在' });
        }
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        await db.run('INSERT INTO users (username, password, name, phone, role) VALUES (?, ?, ?, ?, ?)', [
            username,
            hashedPassword,
            name,
            phone || '',
            'student'
        ]);
        await db.close();
        res.status(201).json({ message: '注册成功' });
    }
    catch (error) {
        res.status(500).json({ error: '服务器内部错误' });
    }
}
async function login(req, res) {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ error: '用户名和密码是必填项' });
        }
        const db = await (0, database_1.getDatabase)();
        const user = await db.get('SELECT * FROM users WHERE username = ?', [username]);
        if (!user) {
            await db.close();
            return res.status(401).json({ error: '用户名或密码错误' });
        }
        const validPassword = await bcryptjs_1.default.compare(password, user.password);
        if (!validPassword) {
            await db.close();
            return res.status(401).json({ error: '用户名或密码错误' });
        }
        const token = jsonwebtoken_1.default.sign({ id: user.id, username: user.username, role: user.role }, process.env.JWT_SECRET, { expiresIn: '24h' });
        await db.close();
        res.json({
            token,
            user: {
                id: user.id,
                username: user.username,
                name: user.name,
                phone: user.phone,
                role: user.role
            }
        });
    }
    catch (error) {
        res.status(500).json({ error: '服务器内部错误' });
    }
}
async function getUserProfile(req, res) {
    try {
        const db = await (0, database_1.getDatabase)();
        const user = await db.get('SELECT id, username, name, phone, role, created_at FROM users WHERE id = ?', [req.user?.id]);
        if (!user) {
            await db.close();
            return res.status(404).json({ error: '用户不存在' });
        }
        await db.close();
        res.json(user);
    }
    catch (error) {
        res.status(500).json({ error: '服务器内部错误' });
    }
}
async function getAllUsers(req, res) {
    try {
        const db = await (0, database_1.getDatabase)();
        const users = await db.all('SELECT id, username, name, phone, role, created_at FROM users');
        await db.close();
        res.json(users);
    }
    catch (error) {
        res.status(500).json({ error: '服务器内部错误' });
    }
}
async function updateUser(req, res) {
    try {
        const { id } = req.params;
        const { name, phone, role } = req.body;
        const db = await (0, database_1.getDatabase)();
        if (role && !['student', 'admin', 'maintenance'].includes(role)) {
            await db.close();
            return res.status(400).json({ error: '无效的角色类型' });
        }
        const updateFields = [];
        const values = [];
        if (name) {
            updateFields.push('name = ?');
            values.push(name);
        }
        if (phone) {
            updateFields.push('phone = ?');
            values.push(phone);
        }
        if (role) {
            updateFields.push('role = ?');
            values.push(role);
        }
        if (updateFields.length === 0) {
            await db.close();
            return res.status(400).json({ error: '没有提供更新字段' });
        }
        values.push(id);
        await db.run(`UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`, values);
        await db.close();
        res.json({ message: '用户信息更新成功' });
    }
    catch (error) {
        res.status(500).json({ error: '服务器内部错误' });
    }
}
async function deleteUser(req, res) {
    try {
        const { id } = req.params;
        const db = await (0, database_1.getDatabase)();
        const user = await db.get('SELECT id FROM users WHERE id = ?', [id]);
        if (!user) {
            await db.close();
            return res.status(404).json({ error: '用户不存在' });
        }
        await db.run('DELETE FROM users WHERE id = ?', [id]);
        await db.close();
        res.json({ message: '用户删除成功' });
    }
    catch (error) {
        res.status(500).json({ error: '服务器内部错误' });
    }
}
