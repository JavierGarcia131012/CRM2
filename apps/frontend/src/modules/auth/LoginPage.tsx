import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/shared/stores/authStore';
import { ShoppingCart, Mail, Lock, ArrowRight, Sparkles, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    try {
      await login(email, password);
      toast.success('¡Bienvenido!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  const fillDemo = (role: 'admin' | 'cashier') => {
    if (role === 'admin') {
      setEmail('superadmin@siemprende.com.mx');
      setPassword('Test123!');
    } else {
      setEmail('cashier@siemprende.com.mx');
      setPassword('Test123!');
    }
    toast.success('Credenciales cargadas. ¡Presiona "Iniciar Sesión"!', {
      icon: '✨',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-500 to-accent-500 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements - Más hermosos */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-accent-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        
        {/* Estrellas flotantes */}
        <div className="absolute top-20 left-20 animate-bounce" style={{ animationDuration: '3s' }}>
          <Sparkles className="w-6 h-6 text-white/30" />
        </div>
        <div className="absolute top-40 right-32 animate-bounce" style={{ animationDuration: '4s', animationDelay: '0.5s' }}>
          <Sparkles className="w-4 h-4 text-white/20" />
        </div>
        <div className="absolute bottom-32 left-1/4 animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}>
          <Sparkles className="w-5 h-5 text-white/25" />
        </div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo and Title con animación mejorada */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-white shadow-2xl mb-6 transform hover:scale-110 hover:rotate-6 transition-all duration-300 group">
            <ShoppingCart className="w-12 h-12 text-primary-600 group-hover:scale-110 transition-transform" />
          </div>
          <h1 className="text-5xl font-black text-white mb-3 flex items-center justify-center gap-3 animate-slide-in">
            CRM Enterprise
            <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
          </h1>
          <p className="text-primary-100 text-lg font-medium animate-slide-in" style={{ animationDelay: '0.1s' }}>
            Sistema de Gestión Empresarial v3.0
          </p>
          <div className="flex items-center justify-center gap-2 mt-3 animate-slide-in" style={{ animationDelay: '0.2s' }}>
            <div className="w-2 h-2 rounded-full bg-success-400 animate-pulse"></div>
            <span className="text-sm text-white/80">Sistema en línea</span>
          </div>
        </div>

        {/* Login Card con efectos mejorados */}
        <div className="card backdrop-blur-xl bg-white/95 shadow-2xl border-0 animate-slide-in" style={{ animationDelay: '0.3s' }}>
          <div className="card-body">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                ¡Bienvenido de vuelta!
              </h2>
              <p className="text-gray-500 mt-2">Ingresa tus credenciales para continuar</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Input mejorado */}
              <div className="group">
                <label className="label flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  Correo Electrónico
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary-600 transition-colors" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input pl-12 group-focus-within:border-primary-400"
                    placeholder="tu@email.com"
                    autoFocus
                  />
                </div>
              </div>

              {/* Password Input mejorado */}
              <div className="group">
                <label className="label flex items-center gap-2">
                  <Lock className="w-4 h-4 text-gray-500" />
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary-600 transition-colors" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input pl-12 pr-12 group-focus-within:border-primary-400"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500 cursor-pointer" 
                  />
                  <span className="text-gray-600 group-hover:text-gray-900 transition-colors">Recordarme</span>
                </label>
                <a href="#" className="text-primary-600 hover:text-primary-700 font-semibold hover:underline transition-all">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              {/* Submit Button mejorado */}
              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary w-full text-base py-4 font-bold"
              >
                {isLoading ? (
                  <>
                    <span className="spinner"></span>
                    Iniciando sesión...
                  </>
                ) : (
                  <>
                    Iniciar Sesión
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {/* Demo Accounts mejorado */}
            <div className="mt-8 pt-6 border-t-2 border-gray-100">
              <p className="text-sm text-gray-600 mb-4 flex items-center justify-center gap-2 font-semibold">
                <Sparkles className="w-4 h-4 text-yellow-500 animate-pulse" />
                Cuentas de Demostración
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => fillDemo('admin')}
                  className="group relative overflow-hidden bg-gradient-to-br from-primary-50 to-primary-100 hover:from-primary-100 hover:to-primary-200 border-2 border-primary-200 rounded-xl p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <div className="relative">
                    <div className="text-3xl mb-2">👨‍💼</div>
                    <div className="font-bold text-primary-900">Admin</div>
                    <div className="text-xs text-primary-600">Acceso Total</div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => fillDemo('cashier')}
                  className="group relative overflow-hidden bg-gradient-to-br from-success-50 to-success-100 hover:from-success-100 hover:to-success-200 border-2 border-success-200 rounded-xl p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <div className="relative">
                    <div className="text-3xl mb-2">💰</div>
                    <div className="font-bold text-success-900">Cajero</div>
                    <div className="text-xs text-success-600">Ventas y POS</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Features mejoradas */}
            <div className="mt-6 pt-6 border-t-2 border-gray-100">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2 p-3 bg-success-50 rounded-lg group hover:bg-success-100 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-success-500 group-hover:scale-125 transition-transform"></div>
                  <span className="font-medium text-success-700">Punto de Venta</span>
                </div>
                <div className="flex items-center gap-2 p-3 bg-primary-50 rounded-lg group hover:bg-primary-100 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-primary-500 group-hover:scale-125 transition-transform"></div>
                  <span className="font-medium text-primary-700">Inventario</span>
                </div>
                <div className="flex items-center gap-2 p-3 bg-accent-50 rounded-lg group hover:bg-accent-100 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-accent-500 group-hover:scale-125 transition-transform"></div>
                  <span className="font-medium text-accent-700">CRM Completo</span>
                </div>
                <div className="flex items-center gap-2 p-3 bg-warning-50 rounded-lg group hover:bg-warning-100 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-warning-500 group-hover:scale-125 transition-transform"></div>
                  <span className="font-medium text-warning-700">Contabilidad</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer mejorado */}
        <div className="text-center mt-8 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <p className="text-primary-100 text-sm font-medium">
            © 2025 CRM Enterprise. Todos los derechos reservados.
          </p>
          <p className="text-primary-200 text-xs mt-2">
            Desarrollado con ❤️ y ☕
          </p>
        </div>
      </div>
    </div>
  );
}
