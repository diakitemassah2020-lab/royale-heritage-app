import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useAppStore } from '../store';
import { Scissors, Camera, Coffee, TrendingUp, AlertTriangle, ArrowRight, LogOut, Settings as SettingsIcon, Sparkles } from 'lucide-react';
import type { AuthUser } from '../types';

export default function Dashboard() {
  const navigate = useNavigate();
  const { getTodaySummary, checkStockAlerts, stockAlerts } = useAppStore();
  const summary = getTodaySummary();
  const { scrollY } = useScroll();
  const headerY = useTransform(scrollY, [0, 100], [0, -10]);
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.95]);
  
  const [hoveredModule, setHoveredModule] = useState<string | null>(null);
  
  const authUser: AuthUser = JSON.parse(localStorage.getItem('auth_user') || '{}');
  
  const handleLogout = () => {
    localStorage.removeItem('auth_user');
    navigate('/login');
  };

  useEffect(() => {
    checkStockAlerts();
  }, [checkStockAlerts]);

  const modules = [
    {
      id: 'couture',
      name: 'Couture / Showroom',
      icon: Scissors,
      path: '/couture',
      sales: summary.coutureSales,
      bgColor: 'bg-stone-50',
      borderColor: 'border-stone-200',
      iconBg: 'bg-gradient-to-br from-stone-700 to-stone-900',
      textColor: 'text-stone-800',
      hoverShadow: 'hover:shadow-stone-200',
    },
    {
      id: 'studio',
      name: 'Studio Photo',
      icon: Camera,
      path: '/studio',
      sales: summary.studioSales,
      bgColor: 'bg-slate-50',
      borderColor: 'border-slate-200',
      iconBg: 'bg-gradient-to-br from-slate-700 to-slate-900',
      textColor: 'text-slate-800',
      hoverShadow: 'hover:shadow-slate-200',
    },
    {
      id: 'minibar',
      name: 'Mini-bar / Game Center',
      icon: Coffee,
      path: '/minibar',
      sales: summary.minibarSales + summary.gamesSales,
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      iconBg: 'bg-gradient-to-br from-amber-700 to-amber-900',
      textColor: 'text-amber-900',
      hoverShadow: 'hover:shadow-amber-200',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-100 via-neutral-50 to-zinc-100 relative overflow-hidden">
      {/* Subtle background texture */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #000 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Header with scroll effects */}
      <motion.header 
        style={{ y: headerY, opacity: headerOpacity }}
        className="bg-white/70 backdrop-blur-xl border-b border-stone-200/50 shadow-sm sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-stone-700 to-stone-900 flex items-center justify-center shadow-lg">
                  <TrendingUp className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-stone-900 tracking-tight">
                    Gestion Comptable
                  </h1>
                  <p className="text-stone-600 text-sm font-light">
                    {new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-right mr-4 px-4 py-2 bg-stone-100 rounded-xl">
                <p className="text-sm font-semibold text-stone-900">{authUser.name}</p>
                <p className="text-xs text-stone-600 capitalize">{authUser.role === 'proprietaire' ? 'Propriétaire' : authUser.role}</p>
              </div>
              
              <Link
                to="/admin/users"
                className="group px-5 py-2.5 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center gap-2"
              >
                <SettingsIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Utilisateurs</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/admin/stations"
                className="group px-5 py-2.5 bg-stone-600 text-white rounded-xl hover:bg-stone-700 transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center gap-2"
              >
                <SettingsIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Caisses</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/credentials"
                className="group px-5 py-2.5 bg-gradient-to-r from-[#8b7355] to-[#6b5842] text-white rounded-xl hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <SettingsIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Codes</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/settings"
                className="group px-5 py-2.5 bg-stone-900 text-white rounded-xl hover:bg-stone-800 transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center gap-2"
              >
                <SettingsIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Paramètres</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <button
                onClick={handleLogout}
                className="p-2.5 bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition-all duration-300 hover:scale-105"
                title="Se déconnecter"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </div>
      </motion.header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stock Alerts with refined design */}
        {stockAlerts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12 bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-3xl p-8 shadow-xl shadow-red-100/50"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-red-500 rounded-2xl shadow-lg">
                <AlertTriangle className="w-7 h-7 text-white" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-bold text-red-900 text-2xl">
                  Alertes de stock
                </h3>
                <p className="text-red-700 text-sm">{stockAlerts.length} article{stockAlerts.length > 1 ? 's nécessitent' : ' nécessite'} votre attention</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-3">
              {stockAlerts.slice(0, 6).map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.4 }}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-red-200"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-stone-900">{alert.itemName}</p>
                      <p className="text-sm text-stone-600 mt-1">
                        Stock actuel: <span className="font-medium text-red-600">{alert.currentStock}</span>
                        {' '}/{' '}
                        Minimum: <span className="font-medium">{alert.minStock}</span>
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                      alert.severity === 'critical' ? 'bg-red-500 text-white' : 'bg-orange-500 text-white'
                    }`}>
                      {alert.severity === 'critical' ? 'Critique' : 'Attention'}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Total Sales Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 rounded-3xl p-10 shadow-2xl shadow-stone-900/20 relative overflow-hidden"
        >
          {/* Animated background pattern */}
          <motion.div
            className="absolute inset-0 opacity-10"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, #fff 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />
          
          <div className="relative flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Sparkles className="w-6 h-6 text-amber-400" />
                <p className="text-stone-300 text-lg font-light tracking-wide">Ventes Totales du Jour</p>
              </div>
              <motion.p 
                className="text-6xl font-bold text-white tracking-tight"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                {summary.totalSales.toLocaleString('fr-FR')} FCFA
              </motion.p>
            </div>
            
            <motion.div
              className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <TrendingUp className="w-10 h-10 text-white" strokeWidth={2} />
            </motion.div>
          </div>
        </motion.div>

        {/* Module Cards - Asymmetrical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => {
            const Icon = module.icon;
            const isHovered = hoveredModule === module.id;
            const isLarge = index === 0; // Make first card larger
            
            return (
              <Link
                key={module.id}
                to={module.path}
                className={`block ${isLarge ? 'md:col-span-2 lg:col-span-1' : ''}`}
                onMouseEnter={() => setHoveredModule(module.id)}
                onMouseLeave={() => setHoveredModule(null)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className={`${module.bgColor} rounded-3xl border-2 ${module.borderColor} p-8 ${isLarge ? 'md:p-10' : ''} shadow-lg ${module.hoverShadow} transition-all duration-300 relative overflow-hidden group`}
                >
                  {/* Hover effect overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/5 to-white/10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  <div className="relative">
                    {/* Icon */}
                    <motion.div
                      className={`${module.iconBg} ${isLarge ? 'w-20 h-20' : 'w-16 h-16'} rounded-2xl flex items-center justify-center shadow-xl shadow-stone-900/20 mb-6`}
                      animate={{
                        rotate: isHovered ? [0, -5, 5, 0] : 0,
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className={`${isLarge ? 'w-10 h-10' : 'w-8 h-8'} text-white`} strokeWidth={2} />
                    </motion.div>
                    
                    {/* Title */}
                    <h2 className={`${isLarge ? 'text-3xl' : 'text-2xl'} font-bold ${module.textColor} mb-4 tracking-tight`}>
                      {module.name}
                    </h2>
                    
                    {/* Sales Amount */}
                    <div className="flex items-baseline gap-2">
                      <p className="text-4xl font-bold text-stone-900">
                        {module.sales.toLocaleString('fr-FR')}
                      </p>
                      <p className="text-stone-600 text-sm font-medium">FCFA</p>
                    </div>
                    
                    <p className="text-stone-600 text-sm mt-2">Ventes aujourd'hui</p>
                    
                    {/* Arrow indicator */}
                    <motion.div
                      className="absolute bottom-8 right-8"
                      animate={{
                        x: isHovered ? 5 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowRight className="w-6 h-6 text-stone-400 group-hover:text-stone-900 transition-colors" />
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Couture', value: summary.coutureSales, color: 'stone' },
            { label: 'Studio', value: summary.studioSales, color: 'slate' },
            { label: 'Mini-bar', value: summary.minibarSales, color: 'amber' },
            { label: 'Jeux', value: summary.gamesSales, color: 'orange' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + index * 0.05 }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border-2 border-stone-200 shadow-lg"
            >
              <p className="text-stone-600 text-sm font-medium mb-2">{stat.label}</p>
              <p className="text-2xl font-bold text-stone-900">{stat.value.toLocaleString('fr-FR')}</p>
              <p className="text-xs text-stone-500 mt-1">FCFA</p>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
