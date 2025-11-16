// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
// import { motion } from 'framer-motion';
// import { Leaf, User, FlaskConical, Shield } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Label } from '@/components/ui/label';
// import Navbar from '@/components/Navbar';

// type UserRole = 'farmer' | 'labExpert' | 'admin';

// const Auth = () => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const [isLogin, setIsLogin] = useState(true);
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [selectedRole, setSelectedRole] = useState<UserRole>('farmer');

//   const roles = [
//     { value: 'farmer' as UserRole, label: t('auth.farmer'), icon: User },
//     { value: 'labExpert' as UserRole, label: t('auth.labExpert'), icon: FlaskConical },
//     { value: 'admin' as UserRole, label: t('auth.admin'), icon: Shield },
//   ];

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // Dummy auth - store role in localStorage
//     localStorage.setItem('userRole', selectedRole);
//     localStorage.setItem('isAuthenticated', 'true');
//     navigate('/dashboard');
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
//       <Navbar />
//       <div className="container mx-auto px-4 py-12">
//         <motion.div
//           initial={{ y: 20, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           className="max-w-md mx-auto"
//         >
//           <div className="text-center mb-8">
//             <motion.div
//               initial={{ scale: 0 }}
//               animate={{ scale: 1 }}
//               transition={{ type: 'spring', stiffness: 200 }}
//               className="inline-block bg-gradient-primary p-4 rounded-2xl mb-4"
//             >
//               <Leaf className="h-12 w-12 text-primary-foreground" />
//             </motion.div>
//             <h1 className="text-3xl font-bold text-foreground mb-2">
//               {isLogin ? t('auth.welcome') : t('auth.getStarted')}
//             </h1>
//             <p className="text-muted-foreground">{t('app.description')}</p>
//           </div>

//           <Card className="shadow-lg">
//             <CardHeader>
//               <CardTitle>{isLogin ? t('auth.login') : t('auth.signup')}</CardTitle>
//               <CardDescription>
//                 {isLogin ? 'Enter your credentials to continue' : 'Create your account to get started'}
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <form onSubmit={handleSubmit} className="space-y-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="email">{t('auth.email')}</Label>
//                   <Input
//                     id="email"
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     required
//                     className="w-full"
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="password">{t('auth.password')}</Label>
//                   <Input
//                     id="password"
//                     type="password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                     className="w-full"
//                   />
//                 </div>

//                 {!isLogin && (
//                   <div className="space-y-3">
//                     <Label>{t('auth.selectRole')}</Label>
//                     <div className="grid grid-cols-3 gap-2">
//                       {roles.map((role) => {
//                         const Icon = role.icon;
//                         return (
//                           <motion.button
//                             key={role.value}
//                             type="button"
//                             whileHover={{ scale: 1.05 }}
//                             whileTap={{ scale: 0.95 }}
//                             onClick={() => setSelectedRole(role.value)}
//                             className={`p-3 rounded-lg border-2 transition-all ${
//                               selectedRole === role.value
//                                 ? 'border-primary bg-primary/10'
//                                 : 'border-border hover:border-primary/50'
//                             }`}
//                           >
//                             <Icon className="h-6 w-6 mx-auto mb-1" />
//                             <span className="text-xs">{role.label}</span>
//                           </motion.button>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 )}

//                 <Button type="submit" className="w-full" size="lg">
//                   {isLogin ? t('auth.login') : t('auth.signup')}
//                 </Button>

//                 <div className="text-center text-sm">
//                   <button
//                     type="button"
//                     onClick={() => setIsLogin(!isLogin)}
//                     className="text-primary hover:underline"
//                   >
//                     {isLogin ? t('auth.dontHaveAccount') : t('auth.alreadyHaveAccount')}
//                   </button>
//                 </div>
//               </form>
//             </CardContent>
//           </Card>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default Auth;
// src/services/authApi.ts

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
  detail?: string;
  message?: string;
}

/**
 * Sign up a new user
 */
export async function signup(data: SignupRequest): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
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
        errorMessage = errorData.detail || errorData.message || 'Signup failed';
      } catch {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
      
      throw new Error(errorMessage);
    }

    const result: AuthResponse = await response.json();
    
    // Store token and user data in localStorage
    localStorage.setItem('access_token', result.access_token);
    localStorage.setItem('user', JSON.stringify(result.user));
    
    return result;
  } catch (error) {
    console.error('Signup error:', error);
    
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
// export async function login(data: LoginRequest): Promise<AuthResponse> {
//   try {
//     console.log('🔄 Attempting login for:', data.email);
    
//     const response = await fetch(`${API_BASE_URL}/auth/login`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(data),
//     });

//     console.log('📡 Response status:', response.status);

//     if (!response.ok) {
//       let errorMessage = 'Login failed';
      
//       try {
//         const errorData: ApiError = await response.json();
//         console.log('❌ Error data:', errorData);
//         errorMessage = errorData.detail || errorData.message || 'Login failed';
//       } catch (parseError) {
//         console.error('Failed to parse error response:', parseError);
//         errorMessage = `HTTP ${response.status}: ${response.statusText}`;
//       }
      
//       throw new Error(errorMessage);
//     }

//     const result: AuthResponse = await response.json();
//     console.log('✅ Login successful, user:', result.user.email);
    
//     // Store token and user data in localStorage
//     localStorage.setItem('access_token', result.access_token);
//     localStorage.setItem('user', JSON.stringify(result.user));
    
//     return result;
//   } catch (error) {
//     console.error('❌ Login error:', error);
    
//     // Ensure we always throw an Error object with a string message
//     if (error instanceof Error) {
//       throw error;
//     } else if (typeof error === 'object' && error !== null) {
//       throw new Error(JSON.stringify(error));
//     } else {
//       throw new Error('An unexpected error occurred during login');
//     }
//   }
// }
/**
 * Login user
 */
export async function login(data: LoginRequest): Promise<AuthResponse> {
  try {
    console.log('🔄 Attempting login for:', data.email);
    
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    console.log('📡 Response status:', response.status);
    console.log('📡 Response ok:', response.ok);

    // Get the response text first
    const responseText = await response.text();
    console.log('📡 Response text:', responseText);

    if (!response.ok) {
      let errorMessage = 'Login failed';
      
      try {
        const errorData = JSON.parse(responseText);
        console.log('❌ Error data:', errorData);
        errorMessage = errorData.detail || errorData.message || 'Login failed';
      } catch (parseError) {
        console.error('Failed to parse error response');
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
      
      throw new Error(String(errorMessage));
    }

    // Parse the success response
    let result: AuthResponse;
    try {
      result = JSON.parse(responseText);
      console.log('✅ Parsed result:', result);
    } catch (parseError) {
      console.error('Failed to parse success response:', parseError);
      throw new Error('Invalid response format from server');
    }

    console.log('✅ Login successful, user:', result.user.email);
    
    // Store token and user data in localStorage
    localStorage.setItem('access_token', result.access_token);
    localStorage.setItem('user', JSON.stringify(result.user));
    
    return result;
    
  } catch (error) {
    console.error('❌ Full login error:', error);
    console.error('❌ Error type:', typeof error);
    console.error('❌ Error constructor:', error?.constructor?.name);
    
    // Force convert to Error with string message
    if (error instanceof Error) {
      throw new Error(String(error.message));
    } else {
      throw new Error('Login failed: ' + String(error));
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
      // Call logout endpoint (optional, for logging purposes)
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }).catch(() => {
        // Ignore errors, we're logging out anyway
      });
    }
    
    // Clear local storage
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    
  } catch (error) {
    console.error('Logout error:', error);
    // Clear local storage even if API call fails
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
        // Token expired or invalid
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');
        throw new Error('Session expired. Please login again.');
      }
      
      throw new Error('Failed to get user info');
    }

    const user: UserData = await response.json();
    
    // Update stored user data
    localStorage.setItem('user', JSON.stringify(user));
    
    return user;
  } catch (error) {
    console.error('Get current user error:', error);
    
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