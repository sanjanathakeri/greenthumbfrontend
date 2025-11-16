// // // src/services/authApi.ts

// // const API_BASE_URL = 'http://localhost:8000';

// // export interface UserData {
// //   id: string;
// //   email: string;
// //   full_name: string;
// //   role: 'farmer' | 'lab_expert' | 'admin';
// //   phone?: string;
// //   location?: string;
// //   created_at: string;
// // }

// // export interface SignupRequest {
// //   email: string;
// //   password: string;
// //   full_name: string;
// //   role: 'farmer' | 'lab_expert' | 'admin';
// //   phone?: string;
// //   location?: string;
// // }

// // export interface LoginRequest {
// //   email: string;
// //   password: string;
// // }

// // export interface AuthResponse {
// //   access_token: string;
// //   token_type: string;
// //   user: UserData;
// // }

// // export interface ApiError {
// //   detail?: string;
// //   message?: string;
// // }

// // /**
// //  * Sign up a new user
// //  */
// // export async function signup(data: SignupRequest): Promise<AuthResponse> {
// //   try {
// //     console.log('🔄 Sending signup request to:', `${API_BASE_URL}/auth/signup`);
// //     console.log('📦 Signup data:', data);

// //     const response = await fetch(`${API_BASE_URL}/auth/signup`, {
// //       method: 'POST',
// //       headers: {
// //         'Content-Type': 'application/json',
// //       },
// //       body: JSON.stringify(data),
// //     });

// //     console.log('📥 Response status:', response.status);

// //     if (!response.ok) {
// //       const errorData: ApiError = await response.json().catch(() => ({}));
// //       console.error('❌ Error response:', errorData);
// //       throw new Error(
// //         errorData.detail || 
// //         errorData.message || 
// //         'Signup failed'
// //       );
// //     }

// //     const result: AuthResponse = await response.json();
// //     console.log('✅ Signup success:', result);
    
// //     // Store token and user data in localStorage
// //     localStorage.setItem('access_token', result.access_token);
// //     localStorage.setItem('user', JSON.stringify(result.user));
// //     localStorage.setItem('userRole', result.user.role);
// //     localStorage.setItem('isAuthenticated', 'true');
    
// //     return result;
// //   } catch (error) {
// //     console.error('💥 Signup error:', error);
// //     throw error;
// //   }
// // }

// // /**
// //  * Login user - FastAPI expects form data, not JSON
// //  */
// // export async function login(data: LoginRequest): Promise<AuthResponse> {
// //   try {
// //     console.log('🔄 Sending login request to:', `${API_BASE_URL}/auth/login`);
// //     console.log('📦 Login data:', data);

// //     // FastAPI OAuth2PasswordRequestForm expects form data
// //     const formData = new URLSearchParams();
// //     formData.append('username', data.email);
// //     formData.append('password', data.password);

// //     const response = await fetch(`${API_BASE_URL}/auth/login`, {
// //       method: 'POST',
// //       headers: {
// //         'Content-Type': 'application/x-www-form-urlencoded',
// //       },
// //       body: formData,
// //     });

// //     console.log('📥 Response status:', response.status);

// //     if (!response.ok) {
// //       const errorData: ApiError = await response.json().catch(() => ({}));
// //       console.error('❌ Error response:', errorData);
// //       throw new Error(
// //         errorData.detail || 
// //         errorData.message || 
// //         'Login failed'
// //       );
// //     }

// //     const result: AuthResponse = await response.json();
// //     console.log('✅ Login success:', result);
    
// //     // Store token and user data in localStorage
// //     localStorage.setItem('access_token', result.access_token);
// //     localStorage.setItem('user', JSON.stringify(result.user));
// //     localStorage.setItem('userRole', result.user.role);
// //     localStorage.setItem('isAuthenticated', 'true');
    
// //     return result;
// //   } catch (error) {
// //     console.error('💥 Login error:', error);
// //     throw error;
// //   }
// // }

// // /**
// //  * Logout user
// //  */
// // export async function logout(): Promise<void> {
// //   try {
// //     localStorage.removeItem('access_token');
// //     localStorage.removeItem('user');
// //     localStorage.removeItem('userRole');
// //     localStorage.removeItem('isAuthenticated');
// //   } catch (error) {
// //     console.error('Logout error:', error);
// //   }
// // }

// // /**
// //  * Get current user info from token
// //  */
// // export async function getCurrentUser(): Promise<UserData> {
// //   try {
// //     const token = localStorage.getItem('access_token');
    
// //     if (!token) {
// //       throw new Error('No authentication token found');
// //     }

// //     const response = await fetch(`${API_BASE_URL}/auth/me`, {
// //       method: 'GET',
// //       headers: {
// //         'Authorization': `Bearer ${token}`,
// //       },
// //     });

// //     if (!response.ok) {
// //       if (response.status === 401) {
// //         localStorage.removeItem('access_token');
// //         localStorage.removeItem('user');
// //         throw new Error('Session expired. Please login again.');
// //       }
// //       throw new Error('Failed to get user info');
// //     }

// //     const user: UserData = await response.json();
// //     localStorage.setItem('user', JSON.stringify(user));
    
// //     return user;
// //   } catch (error) {
// //     console.error('Get current user error:', error);
// //     throw error;
// //   }
// // }

// // /**
// //  * Check if user is authenticated
// //  */
// // export function isAuthenticated(): boolean {
// //   const token = localStorage.getItem('access_token');
// //   return !!token;
// // }

// // /**
// //  * Get stored user data
// //  */
// // export function getStoredUser(): UserData | null {
// //   const userStr = localStorage.getItem('user');
// //   if (!userStr) return null;
  
// //   try {
// //     return JSON.parse(userStr);
// //   } catch {
// //     return null;
// //   }
// // }

// // /**
// //  * Get auth token
// //  */
// // export function getAuthToken(): string | null {
// //   return localStorage.getItem('access_token');
// // }
// const API_BASE_URL = 'http://localhost:8000';

// export interface UserData {
//   _id: string;
//   email: string;
//   role: 'farmer' | 'lab_expert' | 'admin';
//   created_at: string;
//   is_active: boolean;
// }

// export interface SignupRequest {
//   email: string;
//   password: string;
//   role: 'farmer' | 'lab_expert' | 'admin';
// }

// export interface LoginRequest {
//   email: string;
//   password: string;
// }

// export interface AuthResponse {
//   access_token: string;
//   token_type: string;
//   user: UserData;
// }

// export interface ApiError {
//   detail?: string | Array<{loc: string[], msg: string, type: string}> | any;
//   message?: string;
// }

// /**
//  * Parse error detail from backend
//  */
// function parseErrorDetail(detail: any): string {
//   // If detail is an array (validation errors)
//   if (Array.isArray(detail)) {
//     return detail.map(err => err.msg || JSON.stringify(err)).join(', ');
//   }
  
//   // If detail is a string
//   if (typeof detail === 'string') {
//     return detail;
//   }
  
//   // If detail is an object
//   if (typeof detail === 'object') {
//     return JSON.stringify(detail);
//   }
  
//   return 'An error occurred';
// }

// /**
//  * Sign up a new user
//  */
// export async function signup(data: SignupRequest): Promise<AuthResponse> {
//   try {
//     const response = await fetch(`${API_BASE_URL}/auth/signup`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(data),
//     });

//     if (!response.ok) {
//       let errorMessage = 'Signup failed';
      
//       try {
//         const errorData: ApiError = await response.json();
//         errorMessage = errorData.detail 
//           ? parseErrorDetail(errorData.detail)
//           : errorData.message || 'Signup failed';
//       } catch {
//         errorMessage = `HTTP ${response.status}: ${response.statusText}`;
//       }
      
//       throw new Error(errorMessage);
//     }

//     const result: AuthResponse = await response.json();
    
//     localStorage.setItem('access_token', result.access_token);
//     localStorage.setItem('user', JSON.stringify(result.user));
    
//     return result;
//   } catch (error) {
//     console.error('Signup error:', error);
    
//     if (error instanceof Error) {
//       throw error;
//     } else {
//       throw new Error('An unexpected error occurred during signup');
//     }
//   }
// }

// /**
//  * Login user
//  */
// export async function login(data: LoginRequest): Promise<AuthResponse> {
//   try {
//     console.log('🔄 Sending login request to:', `${API_BASE_URL}/auth/login`);
//     console.log('📦 Login data:', data);
    
//     const response = await fetch(`${API_BASE_URL}/auth/login`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(data),
//     });

//     console.log('📥 Response status:', response.status);

//     if (!response.ok) {
//       let errorMessage = 'Login failed';
      
//       try {
//         const errorData: ApiError = await response.json();
//         console.log('❌ Error response:', errorData);
        
//         // Handle array of validation errors or simple string/object
//         errorMessage = errorData.detail 
//           ? parseErrorDetail(errorData.detail)
//           : errorData.message || 'Login failed';
          
//       } catch (parseError) {
//         console.error('Failed to parse error response:', parseError);
//         errorMessage = `HTTP ${response.status}: ${response.statusText}`;
//       }
      
//       throw new Error(errorMessage);
//     }

//     const result: AuthResponse = await response.json();
//     console.log('✅ Login successful:', result.user.email);
    
//     localStorage.setItem('access_token', result.access_token);
//     localStorage.setItem('user', JSON.stringify(result.user));
    
//     return result;
    
//   } catch (error) {
//     console.error('💥 Login error:', error);
    
//     if (error instanceof Error) {
//       throw error;
//     } else {
//       throw new Error('Login failed: ' + String(error));
//     }
//   }
// }

// /**
//  * Logout user
//  */
// export async function logout(): Promise<void> {
//   try {
//     const token = localStorage.getItem('access_token');
    
//     if (token) {
//       await fetch(`${API_BASE_URL}/auth/logout`, {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//         },
//       }).catch(() => {});
//     }
    
//     localStorage.removeItem('access_token');
//     localStorage.removeItem('user');
    
//   } catch (error) {
//     console.error('Logout error:', error);
//     localStorage.removeItem('access_token');
//     localStorage.removeItem('user');
//   }
// }

// /**
//  * Get current user info from token
//  */
// export async function getCurrentUser(): Promise<UserData> {
//   try {
//     const token = localStorage.getItem('access_token');
    
//     if (!token) {
//       throw new Error('No authentication token found');
//     }

//     const response = await fetch(`${API_BASE_URL}/auth/me`, {
//       method: 'GET',
//       headers: {
//         'Authorization': `Bearer ${token}`,
//       },
//     });

//     if (!response.ok) {
//       if (response.status === 401) {
//         localStorage.removeItem('access_token');
//         localStorage.removeItem('user');
//         throw new Error('Session expired. Please login again.');
//       }
      
//       throw new Error('Failed to get user info');
//     }

//     const user: UserData = await response.json();
//     localStorage.setItem('user', JSON.stringify(user));
    
//     return user;
//   } catch (error) {
//     console.error('Get current user error:', error);
    
//     if (error instanceof Error) {
//       throw error;
//     } else {
//       throw new Error('Failed to get user information');
//     }
//   }
// }

// /**
//  * Check if user is authenticated
//  */
// export function isAuthenticated(): boolean {
//   const token = localStorage.getItem('access_token');
//   return !!token;
// }

// /**
//  * Get stored user data
//  */
// export function getStoredUser(): UserData | null {
//   const userStr = localStorage.getItem('user');
//   if (!userStr) return null;
  
//   try {
//     return JSON.parse(userStr);
//   } catch {
//     return null;
//   }
// }

// /**
//  * Get auth token
//  */
// export function getAuthToken(): string | null {
//   return localStorage.getItem('access_token');
// }
const API_BASE_URL = 'http://localhost:8000';

export interface UserData {
  _id: string;
  email: string;
  role: 'farmer' | 'lab_expert' | 'admin';
  created_at: string;
  is_active: boolean;
}

export interface SignupRequest {
  email: string;
  password: string;
  role: 'farmer' | 'lab_expert' | 'admin';
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: UserData;
}

export interface ApiError {
  detail?: string | Array<{loc: string[], msg: string, type: string}> | any;
  message?: string;
}

/**
 * Parse error detail from backend
 */
function parseErrorDetail(detail: any): string {
  if (Array.isArray(detail)) {
    return detail.map(err => err.msg || JSON.stringify(err)).join(', ');
  }
  
  if (typeof detail === 'string') {
    return detail;
  }
  
  if (typeof detail === 'object') {
    return JSON.stringify(detail);
  }
  
  return 'An error occurred';
}

/**
 * Sign up a new user
 */
export async function signup(data: SignupRequest): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      let errorMessage = 'Signup failed';
      
      try {
        const errorData: ApiError = await response.json();
        errorMessage = errorData.detail 
          ? parseErrorDetail(errorData.detail)
          : errorData.message || 'Signup failed';
      } catch {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
      
      throw new Error(errorMessage);
    }

    const result: AuthResponse = await response.json();
    
    localStorage.setItem('access_token', result.access_token);
    localStorage.setItem('user', JSON.stringify(result.user));
    
    return result;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    } else {
      throw new Error('An unexpected error occurred during signup');
    }
  }
}

/**
 * Login user
 */
export async function login(data: LoginRequest): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      let errorMessage = 'Login failed';
      
      try {
        const errorData: ApiError = await response.json();
        errorMessage = errorData.detail 
          ? parseErrorDetail(errorData.detail)
          : errorData.message || 'Login failed';
          
      } catch {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
      
      throw new Error(errorMessage);
    }

    const result: AuthResponse = await response.json();
    
    localStorage.setItem('access_token', result.access_token);
    localStorage.setItem('user', JSON.stringify(result.user));
    
    return result;
    
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    } else {
      throw new Error('Login failed');
    }
  }
}

/**
 * Logout user
 */
export async function logout(): Promise<void> {
  try {
    const token = localStorage.getItem('access_token');
    
    if (token) {
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }).catch(() => {});
    }
    
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    
  } catch (error) {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
  }
}

/**
 * Get current user info from token
 */
export async function getCurrentUser(): Promise<UserData> {
  try {
    const token = localStorage.getItem('access_token');
    
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');
        throw new Error('Session expired. Please login again.');
      }
      
      throw new Error('Failed to get user info');
    }

    const user: UserData = await response.json();
    localStorage.setItem('user', JSON.stringify(user));
    
    return user;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    } else {
      throw new Error('Failed to get user information');
    }
  }
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  const token = localStorage.getItem('access_token');
  return !!token;
}

/**
 * Get stored user data
 */
export function getStoredUser(): UserData | null {
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;
  
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

/**
 * Get auth token
 */
export function getAuthToken(): string | null {
  return localStorage.getItem('access_token');
}