import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  
  const [email, setEmail] = useState('parent@studentpesa.ug');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  // If already logged in, redirect to dashboard
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const success = login(email, password);
    if (success) {
      navigate('/', { replace: true });
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="flex min-h-screen w-full overflow-hidden bg-background-light animate-fade-in">
      {/* Left Panel: Form */}
      <div className="flex w-full flex-col justify-center overflow-y-auto px-6 py-12 lg:w-1/2 lg:px-20 xl:px-32">
        <div className="w-full max-w-[480px] mx-auto">
          <header className="mb-10">
            <div className="flex items-center gap-3 mb-8">
               <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-black">
                   <span className="material-symbols-outlined text-2xl">school</span>
               </div>
               <h2 className="text-xl font-bold">Student Pesa</h2>
            </div>
            <h1 className="text-3xl font-black leading-tight text-gray-900 md:text-4xl mb-3">Welcome Back</h1>
            <p className="text-gray-500">Manage your child's spending safely and easily.</p>
          </header>

          {/* Demo Credentials Box */}
          <div className="mb-8 p-4 bg-blue-50 border border-blue-100 rounded-xl text-sm text-blue-800">
            <p className="font-bold flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-lg">info</span> Demo Credentials
            </p>
            <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                <span className="text-blue-600">Email:</span>
                <span className="font-mono font-medium">parent@studentpesa.ug</span>
                <span className="text-blue-600">Password:</span>
                <span className="font-mono font-medium">password123</span>
            </div>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-5">
             <label className="flex flex-col gap-2">
                <span className="text-sm font-bold text-gray-900">Email Address</span>
                <input 
                    required 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="parent@example.com" 
                    className="h-12 w-full rounded-lg border border-gray-200 px-4 focus:border-primary focus:ring-1 focus:ring-primary transition-colors" 
                />
             </label>

             <label className="flex flex-col gap-2">
                <div className="flex justify-between">
                    <span className="text-sm font-bold text-gray-900">Password</span>
                    <a href="#" className="text-sm font-bold text-primary hover:underline">Forgot?</a>
                </div>
                <div className="relative">
                    <input 
                        required 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••" 
                        className="h-12 w-full rounded-lg border border-gray-200 px-4 focus:border-primary focus:ring-1 focus:ring-primary transition-colors" 
                    />
                    <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                        <span className="material-symbols-outlined">visibility</span>
                    </button>
                </div>
             </label>

             {error && (
                 <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm font-medium flex items-center gap-2">
                     <span className="material-symbols-outlined text-lg">error</span>
                     {error}
                 </div>
             )}

             <button type="submit" className="mt-4 h-12 w-full rounded-lg bg-primary font-bold text-black hover:bg-[#0fdc0f] shadow-lg shadow-primary/20 transition-all active:scale-[0.98]">
                Log In
             </button>
          </form>
          
          <div className="mt-8 text-center text-sm text-gray-500">
             Don't have an account? <a href="#" className="font-bold text-gray-900 hover:text-primary">Sign up now</a>
          </div>
        </div>
      </div>

      {/* Right Panel: Hero */}
      <div className="hidden lg:flex w-1/2 relative bg-gray-900 items-center justify-center overflow-hidden">
        <div 
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC8T1RdQ69SeLmhXeL0krdsSgfIQg9ygGkK4JwFEqa1PZXljZInAjwvFpw9ujNKEhAf8qZym4AoMCJACDQnOsPIRu6veRdGDOWNPrxLLy-j0LWA3120HfrHkI5BoHzoZb2m-bxC_-GMzL6m4_PQJS4SQ_M7vp48hiR3JSM8LXcSFe8RWorSoKycr-EZxszm19BkBFiD9Y85rtwGBX7dPsA7wTChh6bLiXNHo7hREyA992HYb3nAoN1ih4e6SIuiQbDfIZW-A74tFFHG")' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        
        <div className="relative z-10 max-w-lg p-12 text-white">
            <div className="mb-6 w-12 h-12 bg-primary/20 backdrop-blur-md border border-primary/30 rounded-xl flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-3xl">savings</span>
            </div>
            <h2 className="text-4xl font-black leading-tight mb-6">Empowering students, <br/> reassuring parents.</h2>
            <p className="text-lg text-gray-300 font-light">"Student Pesa has completely transformed how I manage school fees and pocket money. It's transparent, instant, and secure."</p>
            
            <div className="mt-8 flex items-center gap-2">
                 <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full bg-gray-700 border-2 border-black"></div>
                    ))}
                 </div>
                 <div className="text-sm font-bold ml-2">Trusted by 2k+ parents</div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Login;