import axios from 'axios';
import type { Category } from '../types';

const API_BASE_URL = 'http://localhost:8000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface AnswerCheckRequest {
  categoryId: string;
  userAnswer: string;
}

export interface AnswerCheckResponse {
  isCorrect: boolean;
  message: string;
  correctAnswers: string[];
}

export const gameAPI = {
  getCategories: async (): Promise<Category[]> => {
    const response = await api.get<Category[]>('/api/categories');
    return response.data;
  },

  checkAnswer: async (data: AnswerCheckRequest): Promise<AnswerCheckResponse> => {
    const response = await api.post<AnswerCheckResponse>('/api/check-answer', data);
    return response.data;
  },
};
