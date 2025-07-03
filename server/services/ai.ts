import OpenAI from "openai";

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
  private openai: OpenAI;

  constructor() {
    this.openai = new OpenAI({ 
      apiKey: process.env.OPENAI_API_KEY 
    });
  }

  async analyzeUserProgress(completedTasks: number, totalTasks: number, categories: Record<string, any>): Promise<TaskAnalysis> {
    try {
      const response = await this.openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: "You are a compassionate AI assistant helping families navigate administrative tasks after losing a loved one. Provide helpful, empathetic guidance while being practical and actionable. Always respond in JSON format."
          },
          {
            role: "user",
            content: `Analyze the user's progress: ${completedTasks} out of ${totalTasks} tasks completed. Categories: ${JSON.stringify(categories)}. 
            
            Provide urgent tasks, recommendations, next steps, and estimated time to complete in this JSON format:
            {
              "urgentTasks": ["task1", "task2"],
              "recommendations": ["rec1", "rec2"],
              "nextSteps": ["step1", "step2"],
              "estimatedTimeToComplete": "timeframe"
            }`
          }
        ],
        response_format: { type: "json_object" }
      });

      const analysis = JSON.parse(response.choices[0].message.content || '{}');
      return {
        urgentTasks: analysis.urgentTasks || [],
        recommendations: analysis.recommendations || [],
        nextSteps: analysis.nextSteps || [],
        estimatedTimeToComplete: analysis.estimatedTimeToComplete || "Unknown"
      };
    } catch (error) {
      console.error('AI analysis failed:', error);
      return this.getFallbackAnalysis();
    }
  }

  async generatePersonalizedGuidance(
    userContext: any,
    completedTasks: string[],
    pendingTasks: string[]
  ): Promise<GuidanceResponse> {
    try {
      const response = await this.openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are a compassionate AI assistant helping families during their time of loss. Provide personalized, empathetic guidance that considers their emotional state while being practical. Always respond in JSON format."
          },
          {
            role: "user",
            content: `Generate personalized guidance for user. Completed tasks: ${JSON.stringify(completedTasks)}. Pending tasks: ${JSON.stringify(pendingTasks)}. User context: ${JSON.stringify(userContext)}.
            
            Provide guidance in this JSON format:
            {
              "title": "guidance title",
              "content": "detailed guidance content",
              "priority": "high|medium|low",
              "actionItems": ["action1", "action2"]
            }`
          }
        ],
        response_format: { type: "json_object" }
      });

      const guidance = JSON.parse(response.choices[0].message.content || '{}');
      return {
        title: guidance.title || "Personalized Guidance",
        content: guidance.content || "Continue working through your tasks at your own pace.",
        priority: guidance.priority as 'high' | 'medium' | 'low' || 'medium',
        actionItems: guidance.actionItems || []
      };
    } catch (error) {
      console.error('AI guidance generation failed:', error);
      return this.getFallbackGuidance();
    }
  }

  async analyzeDocument(documentContent: string, filename: string): Promise<DocumentAnalysis> {
    try {
      const response = await this.openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are an expert document analyzer helping families process legal and administrative documents after a death. Extract key information and suggest relevant tasks. Always respond in JSON format."
          },
          {
            role: "user",
            content: `Analyze this document content: ${documentContent}. Filename: ${filename}.
            
            Extract information and provide analysis in this JSON format:
            {
              "documentType": "type of document",
              "extractedData": {
                "key1": "value1",
                "key2": "value2"
              },
              "suggestedTasks": ["task1", "task2"],
              "requiredActions": ["action1", "action2"]
            }`
          }
        ],
        response_format: { type: "json_object" }
      });

      const analysis = JSON.parse(response.choices[0].message.content || '{}');
      return {
        documentType: analysis.documentType || "unknown",
        extractedData: analysis.extractedData || {},
        suggestedTasks: analysis.suggestedTasks || [],
        requiredActions: analysis.requiredActions || []
      };
    } catch (error) {
      console.error('Document analysis failed:', error);
      return this.getFallbackDocumentAnalysis();
    }
  }

  async generateTaskSuggestions(category: string, userContext: any): Promise<string[]> {
    try {
      const response = await this.openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are an expert in post-death administrative processes. Generate specific, actionable tasks for the given category. Always respond in JSON format."
          },
          {
            role: "user",
            content: `Generate task suggestions for category: ${category}. User context: ${JSON.stringify(userContext)}.
            
            Provide suggestions in this JSON format:
            {
              "tasks": ["task1", "task2", "task3"]
            }`
          }
        ],
        response_format: { type: "json_object" }
      });

      const suggestions = JSON.parse(response.choices[0].message.content || '{}');
      return suggestions.tasks || [];
    } catch (error) {
      console.error('Task suggestion generation failed:', error);
      return this.getFallbackTaskSuggestions(category);
    }
  }

  async generateSmartRecommendations(userProfile: any, recentActivity: any[]): Promise<string[]> {
    try {
      const response = await this.openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are a compassionate AI assistant that anticipates needs and provides proactive recommendations for families handling post-death administration. Be empathetic, practical, and forward-thinking."
          },
          {
            role: "user",
            content: `Based on user profile: ${JSON.stringify(userProfile)} and recent activity: ${JSON.stringify(recentActivity)}, generate 3-5 proactive recommendations that would be helpful.
            
            Provide recommendations in this JSON format:
            {
              "recommendations": ["rec1", "rec2", "rec3"]
            }`
          }
        ],
        response_format: { type: "json_object" }
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return result.recommendations || [];
    } catch (error) {
      console.error('Smart recommendations failed:', error);
      return [
        "Consider setting up a dedicated email for administrative communications",
        "Create a secure folder for important documents",
        "Schedule regular check-ins with family members about progress"
      ];
    }
  }

  async generateAutoTasks(userProfile: any, documentAnalysis?: DocumentAnalysis): Promise<string[]> {
    try {
      const response = await this.openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are an expert in post-death administration. Based on user profile and any document analysis, automatically generate the most important tasks they need to complete. Be comprehensive but prioritize urgent items."
          },
          {
            role: "user",
            content: `User profile: ${JSON.stringify(userProfile)}. Document analysis: ${JSON.stringify(documentAnalysis || {})}. 
            
            Generate 8-12 essential tasks in this JSON format:
            {
              "tasks": [
                {
                  "title": "task title",
                  "description": "detailed description",
                  "category": "high_priority|financial|government|utilities|subscriptions|personal",
                  "priority": "urgent|high|medium|low"
                }
              ]
            }`
          }
        ],
        response_format: { type: "json_object" }
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return result.tasks || [];
    } catch (error) {
      console.error('Auto task generation failed:', error);
      return [];
    }
  }

  private getFallbackAnalysis(): TaskAnalysis {
    return {
      urgentTasks: [
        "Contact Social Security Administration",
        "Obtain death certificates", 
        "Notify banks and credit card companies"
      ],
      recommendations: [
        "Focus on high-priority tasks first",
        "Gather all necessary documents",
        "Keep detailed records of all communications"
      ],
      nextSteps: [
        "Schedule appointment with SSA",
        "Order certified death certificates",
        "Create list of all financial accounts"
      ],
      estimatedTimeToComplete: "2-3 weeks for immediate priorities"
    };
  }

  private getFallbackGuidance(): GuidanceResponse {
    return {
      title: "Take Your Time",
      content: "Remember, there's no rush. Focus on the most urgent tasks first, and don't hesitate to ask for help when you need it.",
      priority: 'medium',
      actionItems: [
        "Prioritize self-care during this difficult time",
        "Focus on one task at a time",
        "Reach out to support when needed"
      ]
    };
  }

  private getFallbackDocumentAnalysis(): DocumentAnalysis {
    return {
      documentType: "document",
      extractedData: {},
      suggestedTasks: [
        "Review document carefully",
        "Keep secure copies",
        "Contact relevant institutions"
      ],
      requiredActions: [
        "File document securely",
        "Note important dates",
        "Follow up as needed"
      ]
    };
  }

  private getFallbackTaskSuggestions(category: string): string[] {
    const suggestions = {
      financial: [
        "Contact primary bank",
        "Review investment accounts", 
        "Notify credit card companies"
      ],
      government: [
        "Contact Social Security Administration",
        "Notify IRS",
        "Update voter registration"
      ],
      utilities: [
        "Contact electric company",
        "Notify gas company", 
        "Update internet/cable services"
      ]
    };
    
    return suggestions[category as keyof typeof suggestions] || [
      "Review category requirements",
      "Gather necessary documents",
      "Contact relevant institutions"
    ];
  }
}

export const aiService = new AIService();