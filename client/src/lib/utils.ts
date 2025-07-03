import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  if (minutes < 60) {
    return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;
  } else if (hours < 24) {
    return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
  } else {
    return `${days} ${days === 1 ? 'day' : 'days'} ago`;
  }
}

export function formatProgress(completed: number, total: number): string {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  return `${percentage}%`;
}

export function getCategoryDisplayName(category: string): string {
  const categoryMap: Record<string, string> = {
    'high_priority': 'High Priority',
    'financial': 'Financial Accounts',
    'government': 'Government Services',
    'utilities': 'Utilities',
    'subscriptions': 'Subscriptions',
    'personal': 'Personal Affairs',
  };
  
  return categoryMap[category] || category;
}

export function getCategoryIcon(category: string): string {
  const iconMap: Record<string, string> = {
    'high_priority': 'fas fa-exclamation-triangle',
    'financial': 'fas fa-university',
    'government': 'fas fa-landmark',
    'utilities': 'fas fa-bolt',
    'subscriptions': 'fas fa-credit-card',
    'personal': 'fas fa-user',
  };
  
  return iconMap[category] || 'fas fa-tasks';
}

export function getCategoryColor(category: string): string {
  const colorMap: Record<string, string> = {
    'high_priority': 'red',
    'financial': 'blue',
    'government': 'purple',
    'utilities': 'yellow',
    'subscriptions': 'green',
    'personal': 'gray',
  };
  
  return colorMap[category] || 'gray';
}

export function getPriorityColor(priority: string): string {
  const colorMap: Record<string, string> = {
    'urgent': 'red',
    'high': 'orange',
    'medium': 'blue',
    'low': 'gray',
  };
  
  return colorMap[priority] || 'gray';
}

export function getStatusColor(status: string): string {
  const colorMap: Record<string, string> = {
    'completed': 'green',
    'in_progress': 'blue',
    'pending': 'gray',
  };
  
  return colorMap[status] || 'gray';
}
