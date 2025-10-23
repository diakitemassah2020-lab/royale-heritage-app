import { Shield, Key, User, Lock, Info, Copy, Check, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Credentials() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (text: string, code: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const credentials = {
    owner: {
      code: 'OWNER',
      name: 'Propriétaire - Accès Complet',
      password: 'owner2025',
      type: 'Propriétaire',
    },
    stations: [
      {
        code: 'MINI001',
        name: 'Mini-bar Principal',
        password: 'mini2025',
        type: 'Mini-bar',
        color: 'from-[#8b7355] to-[#6b5842]',
      },
      {
        code: 'COUT001',
        name: 'Atelier Couture',
        password: 'cout2025',
        type: 'Couture',
        color: 'from-[#9d8b7a] to-[#7d6b5a]',
      },
      {
        code: 'STUD001',
        name: 'Studio Photo',
        password: 'stud2025',
        type: 'Studio Photo',
        color: 'from-[#a89580] to-[#887560]',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f1ea] via-[#faf8f3] to-[#f0ebe3] relative overflow-hidden">
      {/* Background decorations */}
      <motion.div
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#e8dcc8]/20 to-transparent rounded-full blur-3xl"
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

      <div className="relative z-10 p-6 md:p-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[#6b5f52] hover:text-[#4a4238] transition-colors mb-6 group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">Retour au Dashboard</span>
            </Link>

            <div className="flex items-center gap-4 mb-3">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4a4238] to-[#3d352e] flex items-center justify-center shadow-xl"
              >
                <Key className="w-8 h-8 text-[#f5f1ea]" strokeWidth={2} />
              </motion.div>
              <div>
                <h1 className="text-5xl font-bold text-[#3d352e] tracking-tight">
                  Codes d'Accès
                </h1>
                <p className="text-[#6b5f52] text-lg font-light mt-1">
                  Système Royale Héritage
                </p>
              </div>
            </div>
          </motion.div>

          {/* Security Alert */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-amber-50/80 backdrop-blur-sm border border-amber-200/50 rounded-2xl p-6 mb-10 flex items-start gap-4 shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
              <Info className="w-5 h-5 text-amber-700" strokeWidth={2} />
            </div>
            <div>
              <h3 className="font-bold text-amber-900 mb-2 text-lg">
                ⚠️ Informations Confidentielles
              </h3>
              <p className="text-sm text-amber-800 leading-relaxed">
                Ces codes donnent accès au système. Ne les partagez qu'avec les personnes autorisées.
                Pour la production, modifiez immédiatement ces mots de passe par défaut.
              </p>
            </div>
          </motion.div>

          {/* Owner Code */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-gradient-to-br from-[#4a4238] via-[#3d352e] to-[#4a4238] rounded-3xl p-8 md:p-10 mb-10 text-white shadow-2xl shadow-stone-900/30 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <Shield className="w-7 h-7" strokeWidth={2} />
                </div>
                <h2 className="text-3xl font-bold">Accès Propriétaire</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-3 mb-3">
                    <User className="w-5 h-5 opacity-80" />
                    <span className="text-sm opacity-90 font-medium uppercase tracking-wide">Code de connexion</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold font-mono tracking-wider">{credentials.owner.code}</span>
                    <motion.button
                      onClick={() => copyToClipboard(credentials.owner.code, 'owner-code')}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 hover:bg-white/20 rounded-xl transition-colors"
                    >
                      {copiedCode === 'owner-code' ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <Copy className="w-5 h-5" />
                      )}
                    </motion.button>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-3 mb-3">
                    <Lock className="w-5 h-5 opacity-80" />
                    <span className="text-sm opacity-90 font-medium uppercase tracking-wide">Mot de passe</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold font-mono tracking-wider">{credentials.owner.password}</span>
                    <motion.button
                      onClick={() => copyToClipboard(credentials.owner.password, 'owner-password')}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 hover:bg-white/20 rounded-xl transition-colors"
                    >
                      {copiedCode === 'owner-password' ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <Copy className="w-5 h-5" />
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <h4 className="font-bold text-lg mb-3">✅ Privilèges du propriétaire</h4>
                <ul className="space-y-2 text-sm opacity-90">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
                    <span>Vue d'ensemble de toutes les caisses</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
                    <span>Gestion des mots de passe de toutes les caisses</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
                    <span>Accès au Dashboard principal</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
                    <span>Gestion complète des paramètres</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
                    <span>Interface admin pour gérer les stations</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Station Codes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-[#3d352e] mb-6 flex items-center gap-3">
              <Key className="w-7 h-7 text-[#6b5f52]" />
              Codes des Caisses
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {credentials.stations.map((station, index) => (
                <motion.div
                  key={station.code}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
                  className="bg-white/60 backdrop-blur-xl rounded-2xl shadow-xl shadow-stone-300/30 border border-[#e8dcc8]/50 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Card Header */}
                  <div className={`p-6 bg-gradient-to-r ${station.color} text-white`}>
                    <h3 className="font-bold text-xl mb-1">{station.name}</h3>
                    <p className="text-sm opacity-90">{station.type}</p>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#6b5f52] mb-2 font-semibold uppercase tracking-wide">
                        <User className="w-4 h-4" />
                        <span>Code de caisse</span>
                      </div>
                      <div className="flex items-center justify-between bg-[#f5f1ea]/50 rounded-xl p-4 border border-[#e8dcc8]/50">
                        <span className="font-mono font-bold text-[#3d352e] text-lg">
                          {station.code}
                        </span>
                        <motion.button
                          onClick={() => copyToClipboard(station.code, `${station.code}-code`)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 hover:bg-[#e8dcc8]/50 rounded-lg transition-colors"
                        >
                          {copiedCode === `${station.code}-code` ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4 text-[#6b5f52]" />
                          )}
                        </motion.button>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#6b5f52] mb-2 font-semibold uppercase tracking-wide">
                        <Lock className="w-4 h-4" />
                        <span>Mot de passe</span>
                      </div>
                      <div className="flex items-center justify-between bg-[#f5f1ea]/50 rounded-xl p-4 border border-[#e8dcc8]/50">
                        <span className="font-mono font-bold text-[#3d352e] text-lg">
                          {station.password}
                        </span>
                        <motion.button
                          onClick={() => copyToClipboard(station.password, `${station.code}-password`)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 hover:bg-[#e8dcc8]/50 rounded-lg transition-colors"
                        >
                          {copiedCode === `${station.code}-password` ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4 text-[#6b5f52]" />
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-6 pb-6">
                    <div className="bg-[#f5f1ea]/50 rounded-xl p-4 text-xs text-[#6b5f52] border border-[#e8dcc8]/30">
                      <p className="font-semibold mb-2 text-[#4a4238]">Restrictions :</p>
                      <p className="flex items-center gap-1">❌ Pas de modification de mot de passe</p>
                      <p className="flex items-center gap-1">❌ Pas d'accès aux paramètres</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Instructions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-10 bg-blue-50/60 backdrop-blur-sm border border-blue-200/50 rounded-2xl p-8"
          >
            <h3 className="font-bold text-blue-900 mb-6 text-2xl">
              📝 Instructions d'utilisation
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-blue-900 mb-3 text-lg">Pour le Propriétaire</h4>
                <ol className="space-y-2 text-sm text-blue-800">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 flex items-center justify-center text-xs font-bold">1</span>
                    <span>Connectez-vous avec le code <code className="bg-blue-100 px-2 py-0.5 rounded font-mono text-xs">OWNER</code></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 flex items-center justify-center text-xs font-bold">2</span>
                    <span>Mot de passe : <code className="bg-blue-100 px-2 py-0.5 rounded font-mono text-xs">owner2025</code></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 flex items-center justify-center text-xs font-bold">3</span>
                    <span>Redirection automatique vers le Dashboard</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 flex items-center justify-center text-xs font-bold">4</span>
                    <span>Gérez les caisses via le menu "Caisses"</span>
                  </li>
                </ol>
              </div>

              <div>
                <h4 className="font-bold text-blue-900 mb-3 text-lg">Pour les Caissiers</h4>
                <ol className="space-y-2 text-sm text-blue-800">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 flex items-center justify-center text-xs font-bold">1</span>
                    <span>Connectez-vous avec votre code de caisse</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 flex items-center justify-center text-xs font-bold">2</span>
                    <span>Utilisez le mot de passe fourni par le propriétaire</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 flex items-center justify-center text-xs font-bold">3</span>
                    <span>Redirection vers votre interface de caisse</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 flex items-center justify-center text-xs font-bold">4</span>
                    <span>Accès limité : ventes et reçus uniquement</span>
                  </li>
                </ol>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
