import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types
export interface User {
  id: number;
  email: string;
  name: string;
  role: string;
  created_at?: string;
  updated_at?: string;
}

export interface Scale {
  id: number;
  title: string;
  description: string;
  category: string;
  user_id: number;
  published: boolean;
  version: string;
  created_at?: string;
  updated_at?: string;
}

export interface ScaleItem {
  id: number;
  scale_id: number;
  question_text: string;
  question_type: string;
  question_order: number;
  options?: any;
  required: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Survey {
  id: number;
  title: string;
  description: string;
  scale_id: number;
  user_id: number;
  status: string;
  start_date?: string;
  end_date?: string;
  target_participants?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Response {
  id: number;
  survey_id: number;
  participant_name: string;
  participant_email: string;
  participant_age?: number;
  participant_gender?: string;
  response_data: any;
  completed: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Statistics {
  survey_id: number;
  survey_title: string;
  total_responses: number;
  completion_rate: number;
  average_age?: number;
  gender_distribution?: any;
  responses_by_date?: any;
}

// API Functions

// Users
export const getUsers = async (page = 1, per_page = 25) => {
  const response = await api.get<User[]>('/users', { params: { page, per_page } });
  return response.data;
};

export const getUser = async (id: number) => {
  const response = await api.get<User>(`/users/${id}`);
  return response.data;
};

export const createUser = async (user: Partial<User>) => {
  const response = await api.post<User>('/users', { user });
  return response.data;
};

export const updateUser = async (id: number, user: Partial<User>) => {
  const response = await api.put<User>(`/users/${id}`, { user });
  return response.data;
};

export const deleteUser = async (id: number) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};

// Scales
export const getScales = async (page = 1, per_page = 25) => {
  const response = await api.get<Scale[]>('/scales', { params: { page, per_page } });
  return response.data;
};

export const getScale = async (id: number) => {
  const response = await api.get<Scale>(`/scales/${id}`);
  return response.data;
};

export const createScale = async (scale: Partial<Scale>) => {
  const response = await api.post<Scale>('/scales', { scale });
  return response.data;
};

export const updateScale = async (id: number, scale: Partial<Scale>) => {
  const response = await api.put<Scale>(`/scales/${id}`, { scale });
  return response.data;
};

export const deleteScale = async (id: number) => {
  const response = await api.delete(`/scales/${id}`);
  return response.data;
};

export const getScaleItems = async (scaleId: number) => {
  const response = await api.get<ScaleItem[]>(`/scales/${scaleId}/scale_items`);
  return response.data;
};

// Scale Items
export const getScaleItem = async (id: number) => {
  const response = await api.get<ScaleItem>(`/scale_items/${id}`);
  return response.data;
};

export const createScaleItem = async (scaleItem: Partial<ScaleItem>) => {
  const response = await api.post<ScaleItem>('/scale_items', { scale_item: scaleItem });
  return response.data;
};

export const updateScaleItem = async (id: number, scaleItem: Partial<ScaleItem>) => {
  const response = await api.put<ScaleItem>(`/scale_items/${id}`, { scale_item: scaleItem });
  return response.data;
};

export const deleteScaleItem = async (id: number) => {
  const response = await api.delete(`/scale_items/${id}`);
  return response.data;
};

// Surveys
export const getSurveys = async (page = 1, per_page = 25) => {
  const response = await api.get<Survey[]>('/surveys', { params: { page, per_page } });
  return response.data;
};

export const getSurvey = async (id: number) => {
  const response = await api.get<Survey>(`/surveys/${id}`);
  return response.data;
};

export const createSurvey = async (survey: Partial<Survey>) => {
  const response = await api.post<Survey>('/surveys', { survey });
  return response.data;
};

export const updateSurvey = async (id: number, survey: Partial<Survey>) => {
  const response = await api.put<Survey>(`/surveys/${id}`, { survey });
  return response.data;
};

export const deleteSurvey = async (id: number) => {
  const response = await api.delete(`/surveys/${id}`);
  return response.data;
};

export const activateSurvey = async (id: number) => {
  const response = await api.post(`/surveys/${id}/activate`);
  return response.data;
};

export const getSurveyStatistics = async (surveyId: number) => {
  const response = await api.get<Statistics>(`/surveys/${surveyId}/responses/statistics`);
  return response.data;
};

// Responses
export const getResponses = async (page = 1, per_page = 25) => {
  const response = await api.get<Response[]>('/responses', { params: { page, per_page } });
  return response.data;
};

export const getResponse = async (id: number) => {
  const response = await api.get<Response>(`/responses/${id}`);
  return response.data;
};

export const createResponse = async (responseData: Partial<Response>) => {
  const response = await api.post<Response>('/responses', { response: responseData });
  return response.data;
};

export default api;
