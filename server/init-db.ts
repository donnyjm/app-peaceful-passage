import { db } from "./db";
import { users, tasks, activities, aiGuidance } from "@shared/schema";

export async function initializeDatabase() {
  // Check if user already exists
  const existingUsers = await db.select().from(users);
  if (existingUsers.length > 0) {
    console.log("Database already initialized");
    return;
  }

  // Create demo user
  const [user] = await db.insert(users).values({
    username: "demo",
    password: "demo123",
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@example.com",
  }).returning();

  console.log("Created demo user:", user);

  // Create initial tasks
  const initialTasks = [
    {
      userId: user.id,
      title: "Obtain certified copies of death certificate",
      description: "Get at least 10-15 certified copies from the funeral home or vital records office",
      category: "high_priority",
      priority: "urgent",
      status: "pending",
    },
    {
      userId: user.id,
      title: "Contact Social Security Administration",
      description: "Report the death to SSA and discuss survivor benefits",
      category: "government",
      priority: "urgent",
      status: "pending",
    },
    {
      userId: user.id,
      title: "Notify life insurance companies",
      description: "Contact all life insurance providers to initiate claims",
      category: "financial",
      priority: "high",
      status: "pending",
    },
    {
      userId: user.id,
      title: "Contact bank and credit card companies",
      description: "Notify all financial institutions of the death",
      category: "financial",
      priority: "high",
      status: "pending",
    },
    {
      userId: user.id,
      title: "Cancel utilities and services",
      description: "Cancel or transfer utilities, internet, phone, and other services",
      category: "utilities",
      priority: "medium",
      status: "pending",
    },
    {
      userId: user.id,
      title: "Apply for Medicare termination",
      description: "Contact Medicare to terminate benefits",
      category: "government",
      priority: "medium",
      status: "pending",
    },
    {
      userId: user.id,
      title: "Cancel subscriptions and memberships",
      description: "Cancel gym memberships, magazines, streaming services, etc.",
      category: "subscriptions",
      priority: "low",
      status: "pending",
    },
    {
      userId: user.id,
      title: "Organize important documents",
      description: "Gather will, insurance policies, financial statements, etc.",
      category: "personal",
      priority: "high",
      status: "completed",
      completedAt: new Date(),
    },
  ];

  const createdTasks = await db.insert(tasks).values(initialTasks).returning();
  console.log("Created initial tasks:", createdTasks.length);

  // Create initial activities
  const initialActivities = [
    {
      userId: user.id,
      type: "task_completed",
      description: "Completed organizing important documents",
      relatedTaskId: createdTasks[createdTasks.length - 1].id,
    },
    {
      userId: user.id,
      type: "account_created",
      description: "Welcome to Peaceful Passage! Your account has been created and initial tasks have been generated.",
    },
  ];

  await db.insert(activities).values(initialActivities);
  console.log("Created initial activities");

  // Create initial AI guidance
  const initialGuidance = [
    {
      userId: user.id,
      type: "next_action",
      title: "Start with the essentials",
      content: "Focus on obtaining death certificates first - you'll need these for almost everything else. Most institutions require certified copies, not photocopies.",
      priority: "high",
      isRead: false,
    },
    {
      userId: user.id,
      type: "document_reminder",
      title: "Gather important documents",
      content: "While waiting for death certificates, start gathering the will, insurance policies, bank statements, and any other financial documents you can find.",
      priority: "medium",
      isRead: false,
    },
  ];

  await db.insert(aiGuidance).values(initialGuidance);
  console.log("Created initial AI guidance");

  console.log("Database initialization complete!");
}