"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createReport = createReport;
exports.getReports = getReports;
exports.getReportById = getReportById;
exports.updateReport = updateReport;
exports.deleteReport = deleteReport;
exports.getReportStats = getReportStats;
const database_1 = require("../database");
async function createReport(req, res) {
    try {
        const { title, description, location, category, priority, images } = req.body;
        const userId = req.user?.id;
        if (!title || !description || !location || !category) {
            return res.status(400).json({ error: '标题、描述、位置和分类是必填项' });
        }
        const db = await (0, database_1.getDatabase)();
        await db.run('INSERT INTO reports (user_id, title, description, location, category, priority, images) VALUES (?, ?, ?, ?, ?, ?, ?)', [userId, title, description, location, category, priority || 'medium', images || '']);
        await db.close();
        res.status(201).json({ message: '报修申请提交成功' });
    }
    catch (error) {
        res.status(500).json({ error: '服务器内部错误' });
    }
}
async function getReports(req, res) {
    try {
        const { status, category, page = 1, limit = 10 } = req.query;
        const userId = req.user?.id;
        const userRole = req.user?.role;
        const db = await (0, database_1.getDatabase)();
        let query = 'SELECT r.*, u.name as user_name, a.name as assigned_name FROM reports r LEFT JOIN users u ON r.user_id = u.id LEFT JOIN users a ON r.assigned_to = a.id WHERE 1=1';
        const params = [];
        if (userRole !== 'admin') {
            query += ' AND r.user_id = ?';
            params.push(userId);
        }
        if (status) {
            query += ' AND r.status = ?';
            params.push(status);
        }
        if (category) {
            query += ' AND r.category = ?';
            params.push(category);
        }
        query += ' ORDER BY r.created_at DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), (parseInt(page) - 1) * parseInt(limit));
        const reports = await db.all(query, params);
        const countQuery = query.replace(/ORDER BY.*$/, '');
        const count = await db.get(countQuery, params.slice(0, -2));
        await db.close();
        res.json({
            reports,
            total: count ? count.total || reports.length : reports.length,
            page: parseInt(page),
            limit: parseInt(limit)
        });
    }
    catch (error) {
        res.status(500).json({ error: '服务器内部错误' });
    }
}
async function getReportById(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user?.id;
        const userRole = req.user?.role;
        const db = await (0, database_1.getDatabase)();
        const report = await db.get('SELECT r.*, u.name as user_name, u.phone as user_phone, a.name as assigned_name FROM reports r LEFT JOIN users u ON r.user_id = u.id LEFT JOIN users a ON r.assigned_to = a.id WHERE r.id = ?', [id]);
        if (!report) {
            await db.close();
            return res.status(404).json({ error: '报修记录不存在' });
        }
        if (userRole !== 'admin' && report.user_id !== userId) {
            await db.close();
            return res.status(403).json({ error: '无权访问此报修记录' });
        }
        await db.close();
        res.json(report);
    }
    catch (error) {
        res.status(500).json({ error: '服务器内部错误' });
    }
}
async function updateReport(req, res) {
    try {
        const { id } = req.params;
        const { status, assigned_to, title, description, location, category, priority, images } = req.body;
        const userId = req.user?.id;
        const userRole = req.user?.role;
        const db = await (0, database_1.getDatabase)();
        const existingReport = await db.get('SELECT user_id FROM reports WHERE id = ?', [id]);
        if (!existingReport) {
            await db.close();
            return res.status(404).json({ error: '报修记录不存在' });
        }
        if (userRole !== 'admin' && existingReport.user_id !== userId) {
            await db.close();
            return res.status(403).json({ error: '无权修改此报修记录' });
        }
        const updateFields = [];
        const values = [];
        if (title) {
            updateFields.push('title = ?');
            values.push(title);
        }
        if (description) {
            updateFields.push('description = ?');
            values.push(description);
        }
        if (location) {
            updateFields.push('location = ?');
            values.push(location);
        }
        if (category) {
            updateFields.push('category = ?');
            values.push(category);
        }
        if (priority) {
            updateFields.push('priority = ?');
            values.push(priority);
        }
        if (status) {
            updateFields.push('status = ?');
            values.push(status);
        }
        if (assigned_to !== undefined) {
            updateFields.push('assigned_to = ?');
            values.push(assigned_to);
        }
        if (images) {
            updateFields.push('images = ?');
            values.push(images);
        }
        updateFields.push('updated_at = CURRENT_TIMESTAMP');
        if (updateFields.length === 1) {
            await db.close();
            return res.status(400).json({ error: '没有提供更新字段' });
        }
        values.push(id);
        await db.run(`UPDATE reports SET ${updateFields.join(', ')} WHERE id = ?`, values);
        await db.close();
        res.json({ message: '报修记录更新成功' });
    }
    catch (error) {
        res.status(500).json({ error: '服务器内部错误' });
    }
}
async function deleteReport(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user?.id;
        const userRole = req.user?.role;
        const db = await (0, database_1.getDatabase)();
        const report = await db.get('SELECT user_id FROM reports WHERE id = ?', [id]);
        if (!report) {
            await db.close();
            return res.status(404).json({ error: '报修记录不存在' });
        }
        if (userRole !== 'admin' && report.user_id !== userId) {
            await db.close();
            return res.status(403).json({ error: '无权删除此报修记录' });
        }
        await db.run('DELETE FROM reports WHERE id = ?', [id]);
        await db.close();
        res.json({ message: '报修记录删除成功' });
    }
    catch (error) {
        res.status(500).json({ error: '服务器内部错误' });
    }
}
async function getReportStats(req, res) {
    try {
        const db = await (0, database_1.getDatabase)();
        const stats = await db.all(`
      SELECT 
        status,
        COUNT(*) as count,
        ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM reports), 2) as percentage
      FROM reports
      GROUP BY status
    `);
        const categoryStats = await db.all(`
      SELECT 
        category,
        COUNT(*) as count
      FROM reports
      GROUP BY category
    `);
        const monthlyStats = await db.all(`
      SELECT 
        strftime('%Y-%m', created_at) as month,
        COUNT(*) as count
      FROM reports
      GROUP BY month
      ORDER BY month DESC
      LIMIT 6
    `);
        await db.close();
        res.json({
            statusStats: stats,
            categoryStats,
            monthlyStats
        });
    }
    catch (error) {
        res.status(500).json({ error: '服务器内部错误' });
    }
}
