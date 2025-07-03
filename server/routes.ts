import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { aiService } from "./services/ai";
import { insertTaskSchema, insertDocumentSchema } from "@shared/schema";
import multer from "multer";
import path from "path";

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, JPG, PNG, DOC, DOCX files are allowed.'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Auth routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await storage.getUserByUsername(username);
      
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      
      res.json({ user: { id: user.id, username: user.username, firstName: user.firstName, lastName: user.lastName } });
    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }
  });

  // Dashboard data
  app.get("/api/dashboard/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const tasks = await storage.getUserTasks(userId);
      const documents = await storage.getUserDocuments(userId);
      const activities = await storage.getUserActivities(userId, 10);
      const guidance = await storage.getUnreadGuidance(userId);

      const completedTasks = tasks.filter(t => t.status === 'completed').length;
      const urgentTasks = tasks.filter(t => t.priority === 'urgent' && t.status !== 'completed').length;
      const totalTasks = tasks.length;

      // Group tasks by category
      const tasksByCategory = tasks.reduce((acc, task) => {
        if (!acc[task.category]) {
          acc[task.category] = { total: 0, completed: 0, pending: 0, tasks: [] };
        }
        acc[task.category].total++;
        acc[task.category].tasks.push(task);
        if (task.status === 'completed') {
          acc[task.category].completed++;
        } else {
          acc[task.category].pending++;
        }
        return acc;
      }, {} as any);

      res.json({
        user: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          username: user.username,
        },
        progress: {
          completed: completedTasks,
          total: totalTasks,
          percentage: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
        },
        urgent: {
          count: urgentTasks,
        },
        documents: {
          count: documents.length,
        },
        tasksByCategory,
        activities,
        guidance,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard data" });
    }
  });

  // Tasks routes
  app.get("/api/tasks/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const { category, priority } = req.query;
      
      let tasks;
      if (category) {
        tasks = await storage.getTasksByCategory(userId, category as string);
      } else if (priority) {
        tasks = await storage.getTasksByPriority(userId, priority as string);
      } else {
        tasks = await storage.getUserTasks(userId);
      }
      
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tasks" });
    }
  });

  app.post("/api/tasks", async (req, res) => {
    try {
      const validatedData = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(validatedData);
      res.json(task);
    } catch (error) {
      res.status(400).json({ message: "Invalid task data" });
    }
  });

  app.put("/api/tasks/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = req.body;
      const task = await storage.updateTask(id, updates);
      res.json(task);
    } catch (error) {
      res.status(400).json({ message: "Failed to update task" });
    }
  });

  app.post("/api/tasks/:id/complete", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const task = await storage.completeTask(id);
      res.json(task);
    } catch (error) {
      res.status(400).json({ message: "Failed to complete task" });
    }
  });

  app.delete("/api/tasks/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteTask(id);
      res.json({ message: "Task deleted successfully" });
    } catch (error) {
      res.status(400).json({ message: "Failed to delete task" });
    }
  });

  // Documents routes
  app.get("/api/documents/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const documents = await storage.getUserDocuments(userId);
      res.json(documents);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch documents" });
    }
  });

  app.post("/api/documents/upload", upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const { userId } = req.body;
      if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
      }

      const document = await storage.createDocument({
        userId: parseInt(userId),
        filename: req.file.filename,
        originalName: req.file.originalname,
        fileType: req.file.mimetype,
        fileSize: req.file.size,
      });

      res.json(document);
    } catch (error) {
      res.status(500).json({ message: "Failed to upload document" });
    }
  });

  app.delete("/api/documents/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteDocument(id);
      res.json({ message: "Document deleted successfully" });
    } catch (error) {
      res.status(400).json({ message: "Failed to delete document" });
    }
  });

  // AI Guidance routes
  app.post("/api/ai/analyze-progress", async (req, res) => {
    try {
      const { userId } = req.body;
      const tasks = await storage.getUserTasks(userId);
      const completedTasks = tasks.filter(t => t.status === 'completed').length;
      const totalTasks = tasks.length;

      const categories = tasks.reduce((acc, task) => {
        if (!acc[task.category]) {
          acc[task.category] = { total: 0, completed: 0, pending: 0 };
        }
        acc[task.category].total++;
        if (task.status === 'completed') {
          acc[task.category].completed++;
        } else {
          acc[task.category].pending++;
        }
        return acc;
      }, {} as any);

      const analysis = await aiService.analyzeUserProgress(completedTasks, totalTasks, categories);
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ message: "Failed to analyze progress" });
    }
  });

  app.post("/api/ai/generate-guidance", async (req, res) => {
    try {
      const { userId } = req.body;
      const tasks = await storage.getUserTasks(userId);
      const activities = await storage.getUserActivities(userId, 5);
      
      const completedTasks = tasks.filter(t => t.status === 'completed').length;
      const totalTasks = tasks.length;
      const urgentTasks = tasks.filter(t => t.priority === 'urgent' && t.status !== 'completed').length;
      const recentActivity = activities.map(a => a.description);

      const guidance = await aiService.generatePersonalizedGuidance({
        completedTasks,
        totalTasks,
        urgentTasks,
        recentActivity,
      });

      // Save guidance to storage
      await storage.createGuidance({
        userId,
        type: 'next_action',
        title: guidance.title,
        content: guidance.content,
        priority: guidance.priority,
        isRead: false,
      });

      res.json(guidance);
    } catch (error) {
      res.status(500).json({ message: "Failed to generate guidance" });
    }
  });

  app.post("/api/ai/suggest-tasks", async (req, res) => {
    try {
      const { category, userId } = req.body;
      const userTasks = await storage.getUserTasks(userId);
      const userContext = {
        existingTasks: userTasks.length,
        completedTasks: userTasks.filter(t => t.status === 'completed').length,
        category,
      };

      const suggestions = await aiService.generateTaskSuggestions(category, userContext);
      res.json({ suggestions });
    } catch (error) {
      res.status(500).json({ message: "Failed to generate task suggestions" });
    }
  });

  app.put("/api/guidance/:id/read", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const guidance = await storage.markGuidanceAsRead(id);
      res.json(guidance);
    } catch (error) {
      res.status(400).json({ message: "Failed to mark guidance as read" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
