import { 
  users, tasks, documents, activities, aiGuidance,
  type User, type InsertUser, type Task, type InsertTask, 
  type Document, type InsertDocument, type Activity, type InsertActivity,
  type AiGuidance, type InsertAiGuidance
} from "@shared/schema";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Task methods
  getUserTasks(userId: number): Promise<Task[]>;
  getTasksByCategory(userId: number, category: string): Promise<Task[]>;
  getTasksByPriority(userId: number, priority: string): Promise<Task[]>;
  getTask(id: number): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: number, updates: Partial<Task>): Promise<Task>;
  deleteTask(id: number): Promise<void>;
  completeTask(id: number): Promise<Task>;

  // Document methods
  getUserDocuments(userId: number): Promise<Document[]>;
  getDocument(id: number): Promise<Document | undefined>;
  createDocument(document: InsertDocument): Promise<Document>;
  updateDocument(id: number, updates: Partial<Document>): Promise<Document>;
  deleteDocument(id: number): Promise<void>;

  // Activity methods
  getUserActivities(userId: number, limit?: number): Promise<Activity[]>;
  createActivity(activity: InsertActivity): Promise<Activity>;

  // AI Guidance methods
  getUserGuidance(userId: number): Promise<AiGuidance[]>;
  getUnreadGuidance(userId: number): Promise<AiGuidance[]>;
  createGuidance(guidance: InsertAiGuidance): Promise<AiGuidance>;
  markGuidanceAsRead(id: number): Promise<AiGuidance>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User> = new Map();
  private tasks: Map<number, Task> = new Map();
  private documents: Map<number, Document> = new Map();
  private activities: Map<number, Activity> = new Map();
  private aiGuidance: Map<number, AiGuidance> = new Map();
  private currentUserId = 1;
  private currentTaskId = 1;
  private currentDocumentId = 1;
  private currentActivityId = 1;
  private currentGuidanceId = 1;

  constructor() {
    // Create a demo user
    this.createUser({
      username: "sarah_johnson",
      password: "password123",
      firstName: "Sarah",
      lastName: "Johnson",
      email: "sarah.johnson@email.com"
    });
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = {
      ...insertUser,
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    
    // Create initial tasks for the user
    await this.createInitialTasks(id);
    
    return user;
  }

  // Task methods
  async getUserTasks(userId: number): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(task => task.userId === userId);
  }

  async getTasksByCategory(userId: number, category: string): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(
      task => task.userId === userId && task.category === category
    );
  }

  async getTasksByPriority(userId: number, priority: string): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(
      task => task.userId === userId && task.priority === priority
    );
  }

  async getTask(id: number): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = this.currentTaskId++;
    const task: Task = {
      ...insertTask,
      id,
      description: insertTask.description || null,
      status: insertTask.status || 'pending',
      dueDate: insertTask.dueDate || null,
      createdAt: new Date(),
      updatedAt: new Date(),
      completedAt: null,
    };
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(id: number, updates: Partial<Task>): Promise<Task> {
    const task = this.tasks.get(id);
    if (!task) throw new Error('Task not found');
    
    const updatedTask = { ...task, ...updates, updatedAt: new Date() };
    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  async deleteTask(id: number): Promise<void> {
    this.tasks.delete(id);
  }

  async completeTask(id: number): Promise<Task> {
    const task = this.tasks.get(id);
    if (!task) throw new Error('Task not found');
    
    const completedTask = {
      ...task,
      status: 'completed' as const,
      completedAt: new Date(),
      updatedAt: new Date(),
    };
    this.tasks.set(id, completedTask);
    
    // Create activity
    await this.createActivity({
      userId: task.userId,
      type: 'task_completed',
      description: `Completed: ${task.title}`,
      relatedTaskId: id,
      relatedDocumentId: null,
    });
    
    return completedTask;
  }

  // Document methods
  async getUserDocuments(userId: number): Promise<Document[]> {
    return Array.from(this.documents.values()).filter(doc => doc.userId === userId);
  }

  async getDocument(id: number): Promise<Document | undefined> {
    return this.documents.get(id);
  }

  async createDocument(insertDocument: InsertDocument): Promise<Document> {
    const id = this.currentDocumentId++;
    const document: Document = {
      ...insertDocument,
      id,
      uploadedAt: new Date(),
      processed: false,
      extractedData: null,
    };
    this.documents.set(id, document);
    
    // Create activity
    await this.createActivity({
      userId: document.userId,
      type: 'document_uploaded',
      description: `Uploaded: ${document.originalName}`,
      relatedTaskId: null,
      relatedDocumentId: id,
    });
    
    return document;
  }

  async updateDocument(id: number, updates: Partial<Document>): Promise<Document> {
    const document = this.documents.get(id);
    if (!document) throw new Error('Document not found');
    
    const updatedDocument = { ...document, ...updates };
    this.documents.set(id, updatedDocument);
    return updatedDocument;
  }

  async deleteDocument(id: number): Promise<void> {
    this.documents.delete(id);
  }

  // Activity methods
  async getUserActivities(userId: number, limit = 10): Promise<Activity[]> {
    return Array.from(this.activities.values())
      .filter(activity => activity.userId === userId)
      .sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime())
      .slice(0, limit);
  }

  async createActivity(insertActivity: InsertActivity): Promise<Activity> {
    const id = this.currentActivityId++;
    const activity: Activity = {
      ...insertActivity,
      id,
      relatedTaskId: insertActivity.relatedTaskId || null,
      relatedDocumentId: insertActivity.relatedDocumentId || null,
      createdAt: new Date(),
    };
    this.activities.set(id, activity);
    return activity;
  }

  // AI Guidance methods
  async getUserGuidance(userId: number): Promise<AiGuidance[]> {
    return Array.from(this.aiGuidance.values()).filter(guidance => guidance.userId === userId);
  }

  async getUnreadGuidance(userId: number): Promise<AiGuidance[]> {
    return Array.from(this.aiGuidance.values()).filter(
      guidance => guidance.userId === userId && !guidance.isRead
    );
  }

  async createGuidance(insertGuidance: InsertAiGuidance): Promise<AiGuidance> {
    const id = this.currentGuidanceId++;
    const guidance: AiGuidance = {
      ...insertGuidance,
      id,
      priority: insertGuidance.priority || 'medium',
      isRead: insertGuidance.isRead || false,
      createdAt: new Date(),
    };
    this.aiGuidance.set(id, guidance);
    return guidance;
  }

  async markGuidanceAsRead(id: number): Promise<AiGuidance> {
    const guidance = this.aiGuidance.get(id);
    if (!guidance) throw new Error('Guidance not found');
    
    const updatedGuidance = { ...guidance, isRead: true };
    this.aiGuidance.set(id, updatedGuidance);
    return updatedGuidance;
  }

  private async createInitialTasks(userId: number): Promise<void> {
    const initialTasks = [
      // High Priority Tasks
      {
        userId,
        title: "Notify Social Security Administration",
        description: "Contact SSA to report the death and stop benefits",
        category: "high_priority",
        priority: "urgent",
        status: "pending",
        dueDate: "Within 10 days",
      },
      {
        userId,
        title: "Cancel life insurance policies",
        description: "Contact insurance companies to cancel policies and claim benefits",
        category: "high_priority",
        priority: "urgent",
        status: "pending",
        dueDate: "Within 30 days",
      },
      {
        userId,
        title: "Contact employer/HR department",
        description: "Notify employer and arrange for final paycheck and benefits",
        category: "high_priority",
        priority: "urgent",
        status: "pending",
        dueDate: "Within 10 days",
      },
      
      // Financial Tasks
      {
        userId,
        title: "Close checking account at Chase Bank",
        description: "Close bank account and transfer funds to estate account",
        category: "financial",
        priority: "high",
        status: "in_progress",
        dueDate: "Within 60 days",
      },
      {
        userId,
        title: "Cancel automatic payments",
        description: "Stop all automatic payments and subscriptions",
        category: "financial",
        priority: "high",
        status: "completed",
        dueDate: "Within 30 days",
      },
      {
        userId,
        title: "Notify credit card companies",
        description: "Contact credit card companies to close accounts",
        category: "financial",
        priority: "medium",
        status: "pending",
        dueDate: "Within 60 days",
      },
      
      // Government Tasks
      {
        userId,
        title: "Cancel voter registration",
        description: "Notify election office to cancel voter registration",
        category: "government",
        priority: "medium",
        status: "pending",
        dueDate: "Within 90 days",
      },
      {
        userId,
        title: "Return driver's license",
        description: "Return driver's license to DMV",
        category: "government",
        priority: "medium",
        status: "pending",
        dueDate: "Within 60 days",
      },
      
      // Utilities
      {
        userId,
        title: "Transfer utility accounts",
        description: "Transfer or cancel utility accounts (electric, gas, water)",
        category: "utilities",
        priority: "medium",
        status: "pending",
        dueDate: "Within 30 days",
      },
      
      // Subscriptions
      {
        userId,
        title: "Cancel Netflix subscription",
        description: "Cancel streaming service subscription",
        category: "subscriptions",
        priority: "low",
        status: "completed",
        dueDate: "Within 30 days",
      },
      {
        userId,
        title: "Cancel magazine subscriptions",
        description: "Cancel all magazine and newspaper subscriptions",
        category: "subscriptions",
        priority: "low",
        status: "pending",
        dueDate: "Within 60 days",
      },
    ];

    for (const task of initialTasks) {
      await this.createTask(task);
    }

    // Create initial AI guidance
    await this.createGuidance({
      userId,
      type: "next_action",
      title: "Recommended Next Action",
      content: "Based on your progress, we recommend prioritizing the Social Security notification, as it has the earliest deadline and is required for other processes.",
      priority: "high",
      isRead: false,
    });

    await this.createGuidance({
      userId,
      type: "document_reminder",
      title: "Document Reminder",
      content: "Don't forget to keep copies of all correspondence for your records. We've created a digital folder for you to organize important documents.",
      priority: "medium",
      isRead: false,
    });
  }
}

import { db } from "./db";
import { eq, and } from "drizzle-orm";

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getUserTasks(userId: number): Promise<Task[]> {
    return await db.select().from(tasks).where(eq(tasks.userId, userId));
  }

  async getTasksByCategory(userId: number, category: string): Promise<Task[]> {
    return await db.select().from(tasks).where(and(eq(tasks.userId, userId), eq(tasks.category, category)));
  }

  async getTasksByPriority(userId: number, priority: string): Promise<Task[]> {
    return await db.select().from(tasks).where(and(eq(tasks.userId, userId), eq(tasks.priority, priority)));
  }

  async getTask(id: number): Promise<Task | undefined> {
    const [task] = await db.select().from(tasks).where(eq(tasks.id, id));
    return task || undefined;
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const [task] = await db.insert(tasks).values(insertTask).returning();
    return task;
  }

  async updateTask(id: number, updates: Partial<Task>): Promise<Task> {
    const [task] = await db.update(tasks).set(updates).where(eq(tasks.id, id)).returning();
    return task;
  }

  async deleteTask(id: number): Promise<void> {
    await db.delete(tasks).where(eq(tasks.id, id));
  }

  async completeTask(id: number): Promise<Task> {
    const [task] = await db.update(tasks)
      .set({ status: 'completed', completedAt: new Date() })
      .where(eq(tasks.id, id))
      .returning();
    return task;
  }

  async getUserDocuments(userId: number): Promise<Document[]> {
    return await db.select().from(documents).where(eq(documents.userId, userId));
  }

  async getDocument(id: number): Promise<Document | undefined> {
    const [document] = await db.select().from(documents).where(eq(documents.id, id));
    return document || undefined;
  }

  async createDocument(insertDocument: InsertDocument): Promise<Document> {
    const [document] = await db.insert(documents).values(insertDocument).returning();
    return document;
  }

  async updateDocument(id: number, updates: Partial<Document>): Promise<Document> {
    const [document] = await db.update(documents).set(updates).where(eq(documents.id, id)).returning();
    return document;
  }

  async deleteDocument(id: number): Promise<void> {
    await db.delete(documents).where(eq(documents.id, id));
  }

  async getUserActivities(userId: number, limit = 10): Promise<Activity[]> {
    return await db.select().from(activities).where(eq(activities.userId, userId)).limit(limit);
  }

  async createActivity(insertActivity: InsertActivity): Promise<Activity> {
    const [activity] = await db.insert(activities).values(insertActivity).returning();
    return activity;
  }

  async getUserGuidance(userId: number): Promise<AiGuidance[]> {
    return await db.select().from(aiGuidance).where(eq(aiGuidance.userId, userId));
  }

  async getUnreadGuidance(userId: number): Promise<AiGuidance[]> {
    return await db.select().from(aiGuidance).where(and(eq(aiGuidance.userId, userId), eq(aiGuidance.isRead, false)));
  }

  async createGuidance(insertGuidance: InsertAiGuidance): Promise<AiGuidance> {
    const [guidance] = await db.insert(aiGuidance).values(insertGuidance).returning();
    return guidance;
  }

  async markGuidanceAsRead(id: number): Promise<AiGuidance> {
    const [guidance] = await db.update(aiGuidance)
      .set({ isRead: true })
      .where(eq(aiGuidance.id, id))
      .returning();
    return guidance;
  }
}

export const storage = new DatabaseStorage();
