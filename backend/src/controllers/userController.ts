import type { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getDatabase } from '../database';

export async function register(req: Request, res: Response) {
  try {
    const { username, password, name, phone } = req.body;
    
    if (!username || !password || !name) {
      return res.status(400).json({ error: '用户名、密码和姓名是必填项' });
    }

    const db = await getDatabase();
    
    const existingUser = await db.get('SELECT id FROM users WHERE username = ?', [username]);
    if (existingUser) {
      await db.close();
      return res.status(400).json({ error: '用户名已存在' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    await db.run('INSERT INTO users (username, password, name, phone, role) VALUES (?, ?, ?, ?, ?)', [
      username,
      hashedPassword,
      name,
      phone || '',
      'student'
    ]);

    await db.close();
    res.status(201).json({ message: '注册成功' });
  } catch (error) {
    res.status(500).json({ error: '服务器内部错误' });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: '用户名和密码是必填项' });
    }

    const db = await getDatabase();
    const user = await db.get('SELECT * FROM users WHERE username = ?', [username]);
    
    if (!user) {
      await db.close();
      return res.status(401).json({ error: '用户名或密码错误' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    
    if (!validPassword) {
      await db.close();
      return res.status(401).json({ error: '用户名或密码错误' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: '24h' }
    );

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
  } catch (error) {
    res.status(500).json({ error: '服务器内部错误' });
  }
}

export async function getUserProfile(req: Request, res: Response) {
  try {
    const db = await getDatabase();
    const user = await db.get('SELECT id, username, name, phone, role, created_at FROM users WHERE id = ?', [req.user?.id]);
    
    if (!user) {
      await db.close();
      return res.status(404).json({ error: '用户不存在' });
    }

    await db.close();
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: '服务器内部错误' });
  }
}

export async function getAllUsers(req: Request, res: Response) {
  try {
    const db = await getDatabase();
    const users = await db.all('SELECT id, username, name, phone, role, created_at FROM users');
    
    await db.close();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: '服务器内部错误' });
  }
}

export async function updateUser(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { name, phone, role } = req.body;

    const db = await getDatabase();
    
    if (role && !['student', 'admin', 'maintenance'].includes(role)) {
      await db.close();
      return res.status(400).json({ error: '无效的角色类型' });
    }

    const updateFields: string[] = [];
    const values: any[] = [];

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
  } catch (error) {
    res.status(500).json({ error: '服务器内部错误' });
  }
}

export async function deleteUser(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const db = await getDatabase();
    const user = await db.get('SELECT id FROM users WHERE id = ?', [id]);
    
    if (!user) {
      await db.close();
      return res.status(404).json({ error: '用户不存在' });
    }

    await db.run('DELETE FROM users WHERE id = ?', [id]);
    await db.close();
    
    res.json({ message: '用户删除成功' });
  } catch (error) {
    res.status(500).json({ error: '服务器内部错误' });
  }
}
