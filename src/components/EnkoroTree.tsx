'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import TreeNode from '@/components/TreeNode'
import { enkoroData, FamilyMember } from '@/lib/data/treedata'
import FamilyModal from './FamilyModal'
import { ArrowLeft, Crown, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface EnkoroTreeProps {
  onBack: () => void
}

interface ExtendedFamilyMember extends FamilyMember {
  role?: 'arrière-grand-père' | 'arrière-grand-mère' | 'grand-père' | 'grand-mère' | 'père' | 'mère' | 'enfant' | 'petit-enfant' | 'arrière-petit-enfant'
}

export default function EnkoroTree({ onBack }: EnkoroTreeProps) {
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null)

  // Supposons que nous avons une structure similaire pour enkoroData
  const fatherEnkoro = enkoroData.find(member => (member as ExtendedFamilyMember).role === 'père') || enkoroData[0]
  const motherEnkoro = enkoroData.find(member => (member as ExtendedFamilyMember).role === 'mère') || enkoroData[1]
  const enkoroHerself = enkoroData.find(member => 
    (member as ExtendedFamilyMember).role === 'père' || 
    member.name.toLowerCase().includes('enkoro')
  ) || enkoroData[2]

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  }

  const nodeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const
      }
    }
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-amber-900/20 via-yellow-800/10 to-orange-900/20 p-6">
      {/* Header */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-500 bg-clip-text text-transparent mb-2">
          Famille Enkoro
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto rounded-full" />
        <p className="text-amber-200/80 mt-4 text-lg font-light">
          Héritage doré et traditions ancestrales
        </p>
      </motion.div>

      {/* Arbre généalogique */}
      <motion.div
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Parents */}
        <div className="flex justify-center items-center gap-8 md:gap-16 mb-12">
          {fatherEnkoro && (
            <motion.div className="flex flex-col items-center" variants={nodeVariants}>
              <div className="relative">
                <TreeNode member={fatherEnkoro} onSelect={setSelectedMember} />
                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-xs font-bold">P</span>
                </div>
              </div>
              <p className="text-amber-300 text-sm mt-2 font-medium">Père</p>
            </motion.div>
          )}

          <motion.div
            className="flex flex-col items-center"
            variants={nodeVariants}
            whileHover={{ scale: 1.1 }}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
              <Crown className="w-6 h-6 text-white" fill="currentColor" />
            </div>
            <p className="text-yellow-300 text-xs mt-1 font-light">Union</p>
          </motion.div>

          {motherEnkoro && (
            <motion.div className="flex flex-col items-center" variants={nodeVariants}>
              <div className="relative">
                <TreeNode member={motherEnkoro} onSelect={setSelectedMember} />
                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-xs font-bold">M</span>
                </div>
              </div>
              <p className="text-amber-300 text-sm mt-2 font-medium">Mère</p>
            </motion.div>
          )}
        </div>

        {/* Lignes de connexion */}
        <div className="relative flex justify-center mb-8">
          <div className="w-48 h-px bg-gradient-to-r from-amber-400/50 via-yellow-400 to-amber-400/50" />
          <div className="absolute top-0 left-1/2 w-px h-16 bg-gradient-to-b from-yellow-400 to-amber-500 transform -translate-x-1/2" />
        </div>

        {/* Enkoro - Centrée parfaitement */}
        {enkoroHerself && (
          <motion.div
            className="flex justify-center mt-25"
            variants={nodeVariants}
          >
            <div className="flex flex-col items-center">
              <div className="relative flex justify-center items-center w-[120px] h-[120px]">
                {/* Auréole spéciale pour Enkoro */}
                <motion.div
                  className="absolute w-full h-full rounded-full border-2 border-amber-400/30 mb-9"
                  animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                
                {/* Étoiles scintillantes autour */}
                <motion.div
                  className="absolute w-[140px] h-[140px]"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Star className="absolute top-0 left-1/2 w-3 h-3 text-amber-400 transform -translate-x-1/2" fill="currentColor" />
                  <Star className="absolute bottom-0 left-1/2 w-3 h-3 text-yellow-400 transform -translate-x-1/2" fill="currentColor" />
                  <Star className="absolute left-0 top-1/2 w-3 h-3 text-orange-400 transform -translate-y-1/2" fill="currentColor" />
                  <Star className="absolute right-0 top-1/2 w-3 h-3 text-amber-500 transform -translate-y-1/2" fill="currentColor" />
                </motion.div>
                
                {/* TreeNode centré */}
                <div className="relative z-10 transform scale-110">
                  <TreeNode 
                    member={enkoroHerself} 
                    onSelect={setSelectedMember}
                  />
                  <div className="absolute bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white/20">
                    <span className="text-white text-sm font-bold">E</span>
                  </div>
                </div>
              </div>
              <p className="text-amber-200 text-lg mt-3 font-semibold">Enkoro</p>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mt-1" />
            </div>
          </motion.div>
        )}

        {/* Si nous avons plus de membres, les afficher en grille */}
        {enkoroData.length > 3 && (
          <motion.div
            className="mt-16"
            variants={containerVariants}
          >
            <h3 className="text-xl font-semibold text-amber-300 text-center mb-8">Autres membres de la famille</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {enkoroData.slice(3).map((member, /*index*/) => (
                <motion.div 
                  key={member.id}
                  className="flex flex-col items-center"
                  variants={nodeVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <TreeNode member={member} onSelect={setSelectedMember} />
                  <p className="text-amber-300/80 text-xs mt-2 text-center font-medium">
                    {member.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Informations supplémentaires */}
        <motion.div
          className="mt-10 text-center"
          variants={nodeVariants}
        >
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-amber-400/20 p-6 max-w-md mx-auto">
            <h3 className="text-amber-300 font-semibold mb-2">Lignée Enkoro</h3>
            <p className="text-amber-200/80 text-sm leading-relaxed">
              Une famille aux traditions dorées, où chaque génération brille de sa propre lumière. 
              L&apos;héritage se transmet comme un trésor précieux à travers les âges.
            </p>
          </div>
        </motion.div>
      </motion.div>

      {selectedMember && (
        <FamilyModal 
          member={selectedMember} 
          onClose={() => setSelectedMember(null)} 
        />
      )}

      {/* Bouton retour responsive */}
      <motion.div
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-6 md:left-8 z-50"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Button
          onClick={onBack}
          className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-semibold px-3 py-2 sm:px-4 sm:py-2 md:px-6 md:py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-1 sm:gap-2 group touch-manipulation min-h-[44px] min-w-[44px]"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform flex-shrink-0" />
          <span className="text-sm sm:text-base">Retour</span>
        </Button>
      </motion.div>

      {/* Éléments décoratifs dorés */}
      <div className="absolute top-20 right-20 w-2 h-2 bg-amber-400/30 rounded-full animate-pulse" />
      <div className="absolute bottom-32 left-16 w-1 h-1 bg-yellow-400/40 rounded-full animate-ping" />
      <div className="absolute top-1/3 left-8 w-1.5 h-1.5 bg-orange-400/25 rounded-full animate-pulse" />
      <div className="absolute top-1/4 right-12 w-1 h-1 bg-amber-500/30 rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 right-32 w-1.5 h-1.5 bg-yellow-400/20 rounded-full animate-ping" />
    </div>
  )
}