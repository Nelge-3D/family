'use client'

import { useState } from 'react'
import AkumbuTree from '@/components/AkumbuTree'
import EnkoroTree from '@/components/EnkoroTree'
import UnionTree from '@/components/UnionTree'
import { Button } from '@/components/ui/button'
import { AnimatePresence, motion } from 'framer-motion'
import { TreePine, Users, Heart, Sparkles } from 'lucide-react'

type ViewType = 'akumbu' | 'enkoro' | 'union' | null

interface TreeButton {
  id: ViewType
  label: string
  icon: React.ComponentType<{ className?: string }>
  gradient: string
  hoverGradient: string
  description: string
}

export default function Home() {
  const [view, setView] = useState<ViewType>(null)
  const [hoveredButton, setHoveredButton] = useState<ViewType>(null)

  const treeButtons: TreeButton[] = [
    {
      id: 'akumbu',
      label: 'Akumbu',
      icon: TreePine,
      gradient: 'from-emerald-400 via-green-500 to-teal-600',
      hoverGradient: 'from-emerald-300 via-green-400 to-teal-500',
      description: 'Racines ancestrales'
    },
    {
      id: 'union',
      label: 'Union',
      icon: Heart,
      gradient: 'from-rose-400 via-pink-500 to-red-500',
      hoverGradient: 'from-rose-300 via-pink-400 to-red-400',
      description: 'Liens sacrés'
    },
    {
      id: 'enkoro',
      label: 'Enkoro',
      icon: Users,
      gradient: 'from-blue-400 via-indigo-500 to-purple-600',
      hoverGradient: 'from-blue-300 via-indigo-400 to-purple-500',
      description: 'Héritage vivant'
    }
  ]

  const renderTree = () => {
    switch (view) {
      case 'akumbu':
        return <AkumbuTree onBack={() => setView(null)} />
      case 'enkoro':
        return <EnkoroTree onBack={() => setView(null)} />
      case 'union':
        return <UnionTree onBack={() => setView(null)} />
      default:
        return null
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Background animé avec particules */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-gray-900 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/20 via-transparent to-transparent" />
        
        {/* Particules flottantes */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-amber-400/30 rounded-full"
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              repeatType: "reverse",
              delay: Math.random() * 2,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 min-h-screen text-amber-100 flex flex-col items-center justify-center px-6 py-12">
        {/* En-tête avec animation de typing */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center gap-3 mb-4"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Sparkles className="w-8 h-8 text-amber-400" />
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 bg-clip-text text-transparent tracking-wide">
              Arbre Généalogique
            </h1>
            <Sparkles className="w-8 h-8 text-amber-400" />
          </motion.div>
          
          <motion.p
            className="text-lg md:text-xl text-amber-300/80 font-light tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Explorez l&apos;héritage de votre famille
          </motion.p>
        </motion.div>

        {/* Boutons d'arbre en cercle élégant */}
        {!view && (
          <motion.div
            className="relative flex flex-wrap justify-center items-center gap-8 md:gap-12"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {treeButtons.map((button, index) => {
              const IconComponent = button.icon
              const isHovered = hoveredButton === button.id
              
              return (
                <motion.div
                  key={button.id}
                  className="relative"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.6 }}
                >
                  <Button
                    className={`
                      relative w-40 h-40 rounded-full border-2 border-amber-400/30
                      bg-gradient-to-br ${isHovered ? button.hoverGradient : button.gradient} 
                      text-white font-bold shadow-2xl
                      hover:shadow-amber-500/25 hover:border-amber-400/60
                      transition-all duration-300 ease-out
                      flex flex-col items-center justify-center gap-2
                      backdrop-blur-sm
                      group overflow-hidden
                    `}
                    onClick={() => setView(button.id)}
                    onMouseEnter={() => setHoveredButton(button.id)}
                    onMouseLeave={() => setHoveredButton(null)}
                  >
                    {/* Effet de brillance */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-full transition-all duration-700 -translate-x-full" />
                    
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}
                    >
                      <IconComponent className="w-12 h-12 drop-shadow-lg" />
                    </motion.div>
                    
                    <div className="text-center">
                      <div className="text-lg font-bold tracking-wide drop-shadow-md">
                        {button.label}
                      </div>
                      <div className="text-xs opacity-90 font-medium">
                        {button.description}
                      </div>
                    </div>

                    {/* Ring d'animation */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-white/30"
                      initial={{ scale: 1, opacity: 0 }}
                      animate={isHovered ? { scale: 1.1, opacity: 1 } : { scale: 1, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </Button>

                  {/* Lueur ambiante */}
                  <motion.div
                    className={`absolute inset-0 rounded-full bg-gradient-to-br ${button.gradient} opacity-20 blur-xl -z-10`}
                    animate={isHovered ? { scale: 1.3, opacity: 0.4 } : { scale: 1, opacity: 0.2 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              )
            })}

            {/* Cercle décoratif central */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-full h-full rounded-full border border-amber-400/10" />
              <div className="absolute top-1/2 left-1/2 w-96 h-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-400/5" />
            </motion.div>
          </motion.div>
        )}

        {/* Vue d'arbre avec transition fluide */}
        <AnimatePresence mode="wait">
          {view && (
            <motion.div
              key={view}
              initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotateX: 10 }}
              transition={{ 
                duration: 0.6, 
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              className="w-full max-w-7xl mt-10"
            >
              <div className="backdrop-blur-sm bg-white/5 rounded-2xl border border-amber-400/20 shadow-2xl overflow-hidden">
                {renderTree()}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer décoratif */}
        {!view && (
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <div className="flex items-center gap-2 text-amber-400/60 text-sm">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-amber-400/60" />
              <span className="font-light tracking-wider">Mémoire Familiale</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-amber-400/60" />
            </div>
          </motion.div>
        )}
      </div>
    </main>
  )
}