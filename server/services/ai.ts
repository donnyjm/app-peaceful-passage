import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "your-api-key-here"
});

export interface TaskAnalysis {
  urgentTasks: string[];
  recommendations: string[];
  nextSteps: string[];
  estimatedTimeToComplete: string;
}

export interface DocumentAnalysis {
  documentType: string;
  extractedData: Record<string, any>;
  suggestedTasks: string[];
  requiredActions: string[];
}

export interface GuidanceResponse {
  title: string;
  content: string;
  priority: 'high' | 'medium' | 'low';
  actionItems: string[];
}

export class AIService {
  async analyzeUserProgress(completedTasks: number, totalTasks: number, categories: Record<string, any>): Promise<TaskAnalysis> {
    try {
      const prompt = `
        Analyze the following estate administration progress and provide guidance:
        
        Completed Tasks: ${completedTasks}
        Total Tasks: ${totalTasks}
        Progress: ${Math.round((completedTasks / totalTasks) * 100)}%
        
        Categories with pending tasks:
        ${Object.entries(categories).map(([category, data]) => 
          `${category}: ${JSON.stringify(data)}`
        ).join('\n')}
        
        Provide a comprehensive analysis with:
        1. Most urgent tasks that need immediate attention
        2. Personalized recommendations for next steps
        3. Detailed next steps with prioritization
        4. Estimated time to complete remaining tasks
        
        Respond in JSON format with the structure:
        {
          "urgentTasks": ["task1", "task2"],
          "recommendations": ["recommendation1", "recommendation2"],
          "nextSteps": ["step1", "step2"],
          "estimatedTimeToComplete": "timeframe"
        }
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are a compassionate AI assistant specializing in estate administration and end-of-life administrative tasks. Provide helpful, empathetic guidance for families during difficult times."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        max_tokens: 1000,
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return result as TaskAnalysis;
    } catch (error) {
      console.error('Error analyzing user progress:', error);
      throw new Error('Failed to analyze user progress');
    }
  }

  async generatePersonalizedGuidance(
    userContext: {
      completedTasks: number;
      totalTasks: number;
      urgentTasks: number;
      recentActivity: string[];
    }
  ): Promise<GuidanceResponse> {
    try {
      const prompt = `
        Generate personalized guidance for a family member managing estate administration:
        
        Context:
        - Completed ${userContext.completedTasks} out of ${userContext.totalTasks} tasks
        - ${userContext.urgentTasks} urgent tasks remaining
        - Recent activity: ${userContext.recentActivity.join(', ')}
        
        Create compassionate, actionable guidance that:
        1. Acknowledges their progress
        2. Provides clear next steps
        3. Offers emotional support
        4. Prioritizes most important actions
        
        Respond in JSON format:
        {
          "title": "guidance title",
          "content": "detailed guidance content",
          "priority": "high|medium|low",
          "actionItems": ["action1", "action2"]
        }
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are a compassionate AI assistant helping families navigate estate administration. Be empathetic, clear, and supportive in your guidance."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        max_tokens: 800,
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return result as GuidanceResponse;
    } catch (error) {
      console.error('Error generating personalized guidance:', error);
      throw new Error('Failed to generate personalized guidance');
    }
  }

  async analyzeDocument(documentContent: string, filename: string): Promise<DocumentAnalysis> {
    try {
      const prompt = `
        Analyze this document for estate administration purposes:
        
        Filename: ${filename}
        Content: ${documentContent}
        
        Extract relevant information and provide:
        1. Document type identification
        2. Key extracted data points
        3. Suggested tasks based on this document
        4. Required actions or next steps
        
        Respond in JSON format:
        {
          "documentType": "death certificate|will|insurance|bank statement|other",
          "extractedData": {
            "key1": "value1",
            "key2": "value2"
          },
          "suggestedTasks": ["task1", "task2"],
          "requiredActions": ["action1", "action2"]
        }
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are an AI assistant specializing in document analysis for estate administration. Extract relevant information and suggest appropriate actions."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        max_tokens: 1000,
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return result as DocumentAnalysis;
    } catch (error) {
      console.error('Error analyzing document:', error);
      throw new Error('Failed to analyze document');
    }
  }

  async generateTaskSuggestions(category: string, userContext: any): Promise<string[]> {
    try {
      const prompt = `
        Generate task suggestions for the "${category}" category in estate administration:
        
        User Context: ${JSON.stringify(userContext)}
        
        Provide 3-5 specific, actionable tasks that are commonly needed in this category.
        Consider the user's current progress and situation.
        
        Respond in JSON format:
        {
          "tasks": ["task1", "task2", "task3"]
        }
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are an AI assistant specialized in estate administration tasks. Generate relevant, actionable task suggestions."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        max_tokens: 500,
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return result.tasks || [];
    } catch (error) {
      console.error('Error generating task suggestions:', error);
      throw new Error('Failed to generate task suggestions');
    }
  }
}

export const aiService = new AIService();
