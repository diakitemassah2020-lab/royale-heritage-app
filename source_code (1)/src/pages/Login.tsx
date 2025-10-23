import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Sparkles, Lock, Key, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { LoadingDots } from '../components/LoadingSpinner';
import { authApi } from '../api/authApi';

export default function Login() {
  const navigate = useNavigate();
  
  const [stationCode, setStationCode] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!stationCode.trim() || !password.trim()) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    setIsLoggingIn(true);

    try {
      const response = await authApi.stationLogin({
        stationCode: stationCode.trim(),
        password: password.trim(),
      });

      if (response.success && response.data) {
        const station = {
          id: response.data.id.toString(),
          station_code: response.data.station_code,
          station_name: response.data.station_name,
          station_type: response.data.station_type,
        };
        
        localStorage.setItem('auth_station', JSON.stringify(station));
        
        switch (response.data.station_type) {
          case 'owner':
            navigate('/');
            break;
          case 'minibar':
            navigate('/minibar');
            break;
          case 'couture':
            navigate('/couture');
            break;
          case 'studio':
            navigate('/studio');
            break;
          default:
            navigate('/');
        }
      } else {
        setError(response.error || 'Code de caisse ou mot de passe invalide');
        setIsLoggingIn(false);
      }
    } catch (error: any) {
      console.error('Login error:', error);
      setError('Erreur de connexion. Veuillez réessayer.');
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f1ea] via-[#faf8f3] to-[#f0ebe3] relative overflow-hidden">
      {/* Organic background shapes */}
      <motion.div
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#e8dcc8]/20 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#d4c5b0]/20 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      {/* Subtle texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="80" height="80" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M0 0h80v80H0z" fill="none"/%3E%3Cpath d="M0 0h40v40H0z" fill="%23000" fill-opacity="0.03"/%3E%3C/svg%3E")',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Branding & Message */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <div className="space-y-8">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-[#4a4238] via-[#5c524a] to-[#3d352e] shadow-2xl shadow-stone-900/30 mb-8 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent" />
                  <User className="w-12 h-12 text-[#f5f1ea] relative z-10" strokeWidth={1.5} />
                  <motion.div
                    className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-[#d4af37] to-[#c4992b] rounded-full shadow-lg"
                    animate={{
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <Sparkles className="w-4 h-4 text-white m-auto mt-2" strokeWidth={2.5} />
                  </motion.div>
                </div>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-7xl font-bold text-[#3d352e] leading-[0.95] tracking-tight"
              >
                Gestion
                <br />
                <span className="text-[#5c524a]">Élégante</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-xl text-[#6b5f52] font-light leading-relaxed max-w-md"
              >
                Un système de caisse sophistiqué conçu pour
                <span className="font-medium text-[#4a4238]"> Royale Héritage</span>
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="flex items-start gap-4 pt-4"
              >
                <div className="w-12 h-[2px] bg-gradient-to-r from-[#4a4238] to-transparent mt-3" />
                <p className="text-sm text-[#8b7d6f] leading-relaxed">
                  Accédez à votre espace de travail avec votre code personnel
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right side - Login Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="w-full"
          >
            {/* Mobile header */}
            <div className="lg:hidden mb-12 text-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#4a4238] to-[#3d352e] shadow-xl shadow-stone-900/20 mb-6"
              >
                <User className="w-10 h-10 text-[#f5f1ea]" strokeWidth={1.5} />
              </motion.div>
              
              <h1 className="text-5xl font-bold text-[#3d352e] mb-3 tracking-tight">
                Connexion
              </h1>
              <p className="text-lg text-[#6b5f52] font-light">
                Royale Héritage
              </p>
            </div>

            <div className="bg-white/60 backdrop-blur-xl rounded-[2rem] shadow-2xl shadow-stone-300/30 p-10 border border-[#e8dcc8]/50 relative overflow-hidden">
              {/* Subtle card decoration */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#f5f1ea]/50 to-transparent rounded-bl-[3rem]" />
              
              <form onSubmit={handleLogin} className="space-y-7 relative z-10">
                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="bg-red-50/80 backdrop-blur-sm border border-red-200/50 text-red-800 px-5 py-4 rounded-2xl text-sm font-medium shadow-sm"
                  >
                    {error}
                  </motion.div>
                )}

                {/* Station Code Input */}
                <div>
                  <label className="block text-sm font-semibold text-[#4a4238] mb-3 tracking-wide uppercase text-xs">
                    Code de Caisse
                  </label>
                  <motion.div 
                    className="relative group"
                    whileFocus={{ scale: 1.01 }}
                  >
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#8b7d6f] group-focus-within:text-[#4a4238] transition-colors">
                      <Key className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <input
                      type="text"
                      value={stationCode}
                      onChange={(e) => setStationCode(e.target.value.toUpperCase())}
                      placeholder="MINI001, COUT001, STUD001..."
                      className="w-full pl-14 pr-6 py-5 border-2 border-[#e8dcc8] rounded-2xl focus:ring-2 focus:ring-[#4a4238]/20 focus:border-[#4a4238] transition-all duration-300 bg-white/80 backdrop-blur-sm text-[#3d352e] placeholder-[#b8aa99] text-base font-mono uppercase tracking-wide shadow-sm hover:shadow-md hover:border-[#d4c5b0]"
                      disabled={isLoggingIn}
                    />
                  </motion.div>
                </div>

                {/* Password Input */}
                <div>
                  <label className="block text-sm font-semibold text-[#4a4238] mb-3 tracking-wide uppercase text-xs">
                    Mot de passe
                  </label>
                  <motion.div 
                    className="relative group"
                    whileFocus={{ scale: 1.01 }}
                  >
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#8b7d6f] group-focus-within:text-[#4a4238] transition-colors">
                      <Lock className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Entrez votre mot de passe"
                      className="w-full pl-14 pr-14 py-5 border-2 border-[#e8dcc8] rounded-2xl focus:ring-2 focus:ring-[#4a4238]/20 focus:border-[#4a4238] transition-all duration-300 bg-white/80 backdrop-blur-sm text-[#3d352e] placeholder-[#b8aa99] text-base shadow-sm hover:shadow-md hover:border-[#d4c5b0]"
                      disabled={isLoggingIn}
                    />
                    <motion.button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-[#8b7d6f] hover:text-[#4a4238] transition-colors p-1 rounded-lg hover:bg-[#f5f1ea]/50"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" strokeWidth={2} />
                      ) : (
                        <Eye className="w-5 h-5" strokeWidth={2} />
                      )}
                    </motion.button>
                  </motion.div>
                </div>

                {/* Login Button */}
                <motion.button
                  type="submit"
                  disabled={!stationCode.trim() || !password.trim() || isLoggingIn}
                  whileHover={stationCode.trim() && password.trim() && !isLoggingIn ? { scale: 1.02, y: -2 } : {}}
                  whileTap={stationCode.trim() && password.trim() && !isLoggingIn ? { scale: 0.98 } : {}}
                  className={`w-full py-6 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg relative overflow-hidden group ${
                    stationCode.trim() && password.trim() && !isLoggingIn
                      ? 'bg-gradient-to-r from-[#4a4238] via-[#3d352e] to-[#4a4238] bg-size-200 hover:bg-pos-100 text-white hover:shadow-2xl hover:shadow-[#4a4238]/30'
                      : 'bg-[#e8dcc8] text-[#b8aa99] cursor-not-allowed'
                  }`}
                  style={{
                    backgroundSize: '200% auto',
                    backgroundPosition: '0% center',
                  }}
                >
                  {/* Button shine effect */}
                  {stationCode.trim() && password.trim() && !isLoggingIn && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{
                        x: ['-100%', '100%'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />
                  )}
                  
                  <span className="relative z-10">
                    {isLoggingIn ? (
                      <span className="flex items-center justify-center gap-3">
                        <LoadingDots color="white" />
                        <span>Connexion en cours</span>
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-3">
                        <span>Accéder à la caisse</span>
                        <motion.span
                          className="inline-block"
                          animate={stationCode.trim() && password.trim() ? { x: [0, 4, 0] } : {}}
                          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                        </motion.span>
                      </span>
                    )}
                  </span>
                </motion.button>
              </form>
            </div>

            {/* Info footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mt-8 text-center"
            >
              <p className="text-sm text-[#8b7d6f] flex items-center justify-center gap-2">
                <Lock className="w-4 h-4" />
                <span>Connexion sécurisée • Code fourni par le propriétaire</span>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
