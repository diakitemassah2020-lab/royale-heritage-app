import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus, Sparkles, Lock, Mail, Phone, Eye, EyeOff, User } from 'lucide-react';
import { LoadingDots } from '../components/LoadingSpinner';
import { authApi } from '../api/authApi';

export default function Register() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Validation
    if (!formData.displayName.trim()) {
      setError('Veuillez entrer votre nom');
      return;
    }

    if (!formData.email.trim() && !formData.phone.trim()) {
      setError('Veuillez entrer un email ou un numéro de téléphone');
      return;
    }

    if (formData.email && !formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError('Veuillez entrer un email valide');
      return;
    }

    if (!formData.password.trim() || formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    setIsRegistering(true);

    try {
      const response = await authApi.register({
        email: formData.email.trim() || undefined,
        phone: formData.phone.trim() || undefined,
        password: formData.password,
        displayName: formData.displayName.trim(),
      });

      if (response.success && response.data) {
        // Store user info in localStorage
        const user = {
          id: response.data.id.toString(),
          name: response.data.display_name || formData.displayName,
          email: response.data.email,
          phone: response.data.phone,
          encrypted_yw_id: response.data.encrypted_yw_id,
        };
        
        localStorage.setItem('auth_user', JSON.stringify(user));
        
        // Show success message
        alert('Inscription réussie ! Votre compte a été créé. Un administrateur doit vous assigner un rôle.');
        
        // Navigate to login or dashboard
        navigate('/login');
      } else {
        setError(response.error || 'Erreur lors de l\'inscription');
        setIsRegistering(false);
      }
    } catch (error: any) {
      console.error('Register error:', error);
      setError('Erreur de connexion. Veuillez réessayer.');
      setIsRegistering(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-100 via-neutral-50 to-zinc-100 relative overflow-hidden">
      {/* Subtle animated background patterns */}
      <motion.div
        className="absolute inset-0 opacity-[0.02]"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'linear',
        }}
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #000 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 flex items-center justify-center min-h-screen p-6 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-md w-full"
        >
          {/* Header with dramatic typography */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-stone-700 via-stone-600 to-stone-800 shadow-2xl shadow-stone-900/20 mb-8 relative"
            >
              <UserPlus className="w-10 h-10 text-stone-50" strokeWidth={1.5} />
              <motion.div
                className="absolute -top-1 -right-1 w-5 h-5 bg-amber-400 rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <Sparkles className="w-3 h-3 text-white m-auto mt-1" />
              </motion.div>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-5xl md:text-6xl font-bold text-stone-800 mb-4 tracking-tight"
            >
              Inscription
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg text-stone-600 font-light tracking-wide"
            >
              Créez votre compte
            </motion.p>
          </div>

          {/* Register Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl shadow-stone-200/50 p-8 border border-stone-200">
              <form onSubmit={handleRegister} className="space-y-6">
                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 border-2 border-red-200 text-red-800 px-4 py-3 rounded-2xl text-sm"
                  >
                    {error}
                  </motion.div>
                )}

                {/* Name Input */}
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-3 tracking-wide">
                    Nom complet
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
                      <User className="w-5 h-5" />
                    </div>
                    <input
                      type="text"
                      name="displayName"
                      value={formData.displayName}
                      onChange={handleChange}
                      placeholder="Votre nom"
                      className="w-full pl-12 pr-6 py-4 border-2 border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-all bg-white text-stone-800 placeholder-stone-400 text-lg"
                      disabled={isRegistering}
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-3 tracking-wide">
                    Email
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
                      <Mail className="w-5 h-5" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="email@exemple.com"
                      className="w-full pl-12 pr-6 py-4 border-2 border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-all bg-white text-stone-800 placeholder-stone-400 text-lg"
                      disabled={isRegistering}
                    />
                  </div>
                </div>

                {/* Phone Input */}
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-3 tracking-wide">
                    Téléphone (optionnel)
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
                      <Phone className="w-5 h-5" />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+237..."
                      className="w-full pl-12 pr-6 py-4 border-2 border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-all bg-white text-stone-800 placeholder-stone-400 text-lg"
                      disabled={isRegistering}
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-3 tracking-wide">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
                      <Lock className="w-5 h-5" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Minimum 6 caractères"
                      className="w-full pl-12 pr-12 py-4 border-2 border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-all bg-white text-stone-800 placeholder-stone-400 text-lg"
                      disabled={isRegistering}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm Password Input */}
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-3 tracking-wide">
                    Confirmer le mot de passe
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
                      <Lock className="w-5 h-5" />
                    </div>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirmez votre mot de passe"
                      className="w-full pl-12 pr-12 py-4 border-2 border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-all bg-white text-stone-800 placeholder-stone-400 text-lg"
                      disabled={isRegistering}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Register Button */}
                <motion.button
                  type="submit"
                  disabled={isRegistering}
                  whileHover={!isRegistering ? { scale: 1.02 } : {}}
                  whileTap={!isRegistering ? { scale: 0.98 } : {}}
                  className={`w-full py-5 rounded-2xl font-semibold text-lg transition-all shadow-lg ${
                    !isRegistering
                      ? 'bg-gradient-to-r from-stone-800 via-stone-700 to-stone-800 text-white hover:shadow-2xl hover:shadow-stone-900/30'
                      : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                  }`}
                >
                  {isRegistering ? (
                    <span className="flex items-center justify-center gap-3">
                      <LoadingDots color="white" />
                      <span>Inscription en cours</span>
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      S'inscrire
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </span>
                  )}
                </motion.button>
              </form>

              {/* Login Link */}
              <div className="mt-6 text-center">
                <p className="text-stone-600 text-sm">
                  Vous avez déjà un compte ?{' '}
                  <Link
                    to="/login"
                    className="font-semibold text-stone-800 hover:text-stone-900 transition-colors"
                  >
                    Se connecter
                  </Link>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-8 bg-amber-50 border-2 border-amber-200 rounded-2xl p-6 text-center"
          >
            <p className="text-sm text-amber-900">
              <strong>Note:</strong> Après inscription, un administrateur doit vous assigner un rôle avant que vous puissiez accéder aux modules.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
