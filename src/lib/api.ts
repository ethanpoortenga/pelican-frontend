// API Client for Frontend-Backend Communication

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Types for API responses
export interface User {
  id: string;
  email: string;
  name?: string;
  role: 'admin' | 'member';
}

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}

export interface ApiError {
  error: boolean;
  message: string;
}

// Helper function to get auth token from localStorage
function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('auth_token');
}

// Helper function to make authenticated requests
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getAuthToken();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({
        error: true,
        message: `HTTP ${response.status}: ${response.statusText}`,
      }));
      throw new Error(errorData.message || 'API request failed');
    }

    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

// Auth API functions
export const authAPI = {
  // Register new user
  register: async (data: {
    email: string;
    password: string;
    name?: string;
  }): Promise<AuthResponse> => {
    return apiRequest<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Login user
  login: async (data: {
    email: string;
    password: string;
  }): Promise<AuthResponse> => {
    return apiRequest<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Google OAuth login
  googleLogin: async (credential: string): Promise<AuthResponse> => {
    return apiRequest<AuthResponse>('/api/auth/google', {
      method: 'POST',
      body: JSON.stringify({ credential }),
    });
  },

  // Get current user
  me: async (): Promise<{ user: User }> => {
    return apiRequest<{ user: User }>('/api/auth/me');
  },

  // Logout user
  logout: async (): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>('/api/auth/logout', {
      method: 'POST',
    });
  },

  // Refresh token
  refresh: async (): Promise<{ token: string }> => {
    return apiRequest<{ token: string }>('/api/auth/refresh', {
      method: 'POST',
    });
  },
};

// Health API functions
export const healthAPI = {
  // Basic health check
  check: async (): Promise<{
    status: string;
    timestamp: string;
    uptime: number;
    environment: string;
  }> => {
    return apiRequest<{
      status: string;
      timestamp: string;
      uptime: number;
      environment: string;
    }>('/api/health');
  },

  // Detailed health check
  detailed: async (): Promise<any> => {
    return apiRequest<any>('/api/health/detailed');
  },
};

// User API functions
export const userAPI = {
  // Get all users (admin only)
  getAll: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    search?: string;
  }): Promise<{
    users: User[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }> => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.status) queryParams.append('status', params.status);
    if (params?.search) queryParams.append('search', params.search);

    const queryString = queryParams.toString();
    const endpoint = `/api/users${queryString ? `?${queryString}` : ''}`;

    return apiRequest(endpoint);
  },

  // Get user by ID
  getById: async (id: string): Promise<{ user: User }> => {
    return apiRequest<{ user: User }>(`/api/users/${id}`);
  },

  // Update user
  update: async (
    id: string,
    data: { name?: string; email?: string; status?: string }
  ): Promise<{ message: string; user: User }> => {
    return apiRequest<{ message: string; user: User }>(`/api/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  // Delete user (admin only)
  delete: async (id: string): Promise<{ message: string; user: User }> => {
    return apiRequest<{ message: string; user: User }>(`/api/users/${id}`, {
      method: 'DELETE',
    });
  },

  // Get user statistics (admin only)
  getStats: async (): Promise<{
    totalUsers: number;
    activeUsers: number;
    inactiveUsers: number;
    suspendedUsers: number;
    newUsersThisMonth: number;
    usersByRole: {
      admin: number;
      user: number;
    };
  }> => {
    return apiRequest('/api/users/stats/overview');
  },
};

// Token management functions
export const tokenManager = {
  // Save token to localStorage
  save: (token: string): void => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token);
    }
  },

  // Get token from localStorage
  get: (): string | null => {
    return getAuthToken();
  },

  // Remove token from localStorage
  remove: (): void => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
    }
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    return !!getAuthToken();
  },
};

// Export the main API object
export const api = {
  auth: authAPI,
  health: healthAPI,
  user: userAPI,
  token: tokenManager,
};

export default api;
