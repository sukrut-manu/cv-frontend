class APIClient {
  private baseURL: string;
  private token: string | null;

  constructor() {
    this.baseURL = 'http://localhost:3000';
    this.token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (response.status === 401) {
        const refreshed = await this.refreshToken();
        if (refreshed) {
          config.headers = {
            ...config.headers,
            Authorization: `Bearer ${this.token}`,
          };
          return fetch(url, config);
        } else {
          this.logout();
          window.location.href = '/';
          return response;
        }
      }

      return response;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  private async refreshToken(): Promise<boolean> {
    if (typeof window === 'undefined') return false;

    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) return false;

    try {
      const response = await fetch(`${this.baseURL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });

      const data = await response.json();

      if (data.success) {
        this.token = data.tokens.accessToken;
        localStorage.setItem('token', data.tokens.accessToken);
        return true;
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
    }

    return false;
  }

  // Auth methods
  async register(userData: { fullName: string; email: string; password: string }) {
    const requestData = {
      name: userData.fullName,
      email: userData.email,
      password: userData.password
    };

    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(requestData),
    });
    const data = await response.json();

    if (data.success && data.tokens && typeof window !== 'undefined') {
      this.token = data.tokens.accessToken;
      localStorage.setItem('token', data.tokens.accessToken);
      localStorage.setItem('refreshToken', data.tokens.refreshToken);
      localStorage.setItem('user', JSON.stringify(data.user));
    }

    return data;
  }

  async login(credentials: { email: string; password: string }) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    const data = await response.json();

    if (data.success && data.tokens && typeof window !== 'undefined') {
      this.token = data.tokens.accessToken;
      localStorage.setItem('token', data.tokens.accessToken);
      localStorage.setItem('refreshToken', data.tokens.refreshToken);
      localStorage.setItem('user', JSON.stringify(data.user));
    }

    return data;
  }

  logout() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
    }
  }

  // User methods
  async getUserProfile() {
    const response = await this.request('/users/profile');
    return response.json();
  }

  async updateUserProfile(userData: { name?: string; email?: string }) {
    const response = await this.request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
    return response.json();
  }

  // Flashcard methods
  async generateFlashcards(data: {
    topic: string;
    difficulty: string;
    count: number;
    customPrompt?: string;
  }) {
    const response = await this.request('/flashcards/generate', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.json();
  }

  async getFlashcardSets(params?: { page?: number; limit?: number; search?: string }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);

    const response = await this.request(`/flashcards/sets?${queryParams}`);
    return response.json();
  }

  async getFlashcardSet(setId: string) {
    const response = await this.request(`/flashcards/${setId}`);
    return response.json();
  }

  async studyFlashcards(setId: string) {
    const response = await this.request(`/flashcards/${setId}/study`);
    return response.json();
  }

  async recordStudyProgress(setId: string, progress: {
    cardId: string;
    isCorrect: boolean;
    timeSpent: number;
  }) {
    const response = await this.request(`/flashcards/${setId}/study/progress`, {
      method: 'POST',
      body: JSON.stringify(progress),
    });
    return response.json();
  }

  // Quiz methods
  async generateQuiz(data: {
    title: string;
    topic: string;
    difficulty: string;
    numQuestions: number;
    questionTypes: string[];
    fileId?: string;
  }) {
    const response = await this.request('/quiz/generate', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.json();
  }

  async getQuizzes(params?: { page?: number; limit?: number; difficulty?: string; search?: string }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.difficulty) queryParams.append('difficulty', params.difficulty);
    if (params?.search) queryParams.append('search', params.search);

    const response = await this.request(`/quiz?${queryParams}`);
    return response.json();
  }

  async startQuizAttempt(quizId: string) {
    const response = await this.request(`/quiz/${quizId}/attempt`, {
      method: 'POST',
    });
    return response.json();
  }

  async submitQuizAnswer(attemptId: string, answer: {
    questionId: string;
    answer: string;
  }) {
    const response = await this.request(`/quiz/attempt/${attemptId}/answer`, {
      method: 'POST',
      body: JSON.stringify(answer),
    });
    return response.json();
  }

  async completeQuiz(attemptId: string) {
    const response = await this.request(`/quiz/attempt/${attemptId}/complete`, {
      method: 'POST',
    });
    return response.json();
  }

  // Interview methods
  async createInterview(data: {
    topic: string;
    type: string;
    difficulty: string;
    numberOfQuestions: number;
  }) {
    const response = await this.request('/interview/create', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.json();
  }

  async getInterviews(params?: { page?: number; limit?: number }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const response = await this.request(`/interview?${queryParams}`);
    return response.json();
  }

  // Topic explanation methods
  async generateTopicExplanation(data: {
    topic: string;
    depth: string;
    slideCount: number;
    format: string;
  }) {
    const response = await this.request('/topics/explain', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.json();
  }

  // Mentor chat methods
  async createMentorConversation(data: { title: string }) {
    const response = await this.request('/mentor/conversation', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.json();
  }

  async sendMentorMessage(conversationId: string, message: string) {
    const response = await this.request(`/mentor/conversation/${conversationId}/message`, {
      method: 'POST',
      body: JSON.stringify({ message }),
    });
    return response.json();
  }

  async getMentorConversation(conversationId: string) {
    const response = await this.request(`/mentor/conversation/${conversationId}`);
    return response.json();
  }

  // Roadmap methods
  async generateRoadmap(data: {
    goal: string;
    currentLevel: string;
    timeframe: string;
    focusAreas: string[];
  }) {
    const response = await this.request('/roadmap/generate', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.json();
  }

  async getRoadmaps(params?: { page?: number; limit?: number }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const response = await this.request(`/roadmap?${queryParams}`);
    return response.json();
  }

  // File upload methods
  async uploadPDF(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    const response = await this.request('/upload/pdf', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
      body: formData,
    });
    return response.json();
  }

  async getUploadedFiles(params?: { page?: number; limit?: number }) {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const response = await this.request(`/upload/files?${queryParams}`);
    return response.json();
  }

  // Health check
  async healthCheck() {
    const response = await this.request('/health');
    return response.json();
  }
}

export const api = new APIClient();