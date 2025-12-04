/**
 * TypeScript Type Definitions
 * Centralized types for the backend application
 */

import { Request } from 'express';

// Extend Express Request to include authenticated user
export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
  };
}

// Transaction data from CSV/PDF parsing
export interface ParsedTransaction {
  date: Date;
  description: string;
  amount: number;
  type: 'DEBIT' | 'CREDIT';
  error?: string;
}

// User registration/login DTOs
export interface RegisterDTO {
  email: string;
  password: string;
  name: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

// Insights/Analytics response
export interface InsightsData {
  totalIncome: number;
  totalExpenses: number;
  netSavings: number;
  categoryBreakdown: {
    category: string;
    total: number;
    count: number;
    percentage: number;
  }[];
  monthlyTrend: {
    month: string;
    income: number;
    expenses: number;
  }[];
  topExpenses: {
    description: string;
    amount: number;
    date: Date;
    category: string;
  }[];
}

// JWT Payload
export interface JWTPayload {
  userId: string;
  email: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  uploadId?: string;
}