'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import TreeNode from '@/components/TreeNode'
import { akumbuData, FamilyMember } from '@/lib/data/treedata'
import FamilyModal from './FamilyModal'
import { ArrowLeft, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface AkumbuTreeProps {
  onBack: () => void
}

interface ExtendedFamilyMember extends FamilyMember {
    role?: 'arrière-grand-père' | 'arrière-grand-mère' | 'grand-père' | 'grand-mère' | 'père' | 'mère' | 'enfant' | 'petit-enfant' | 'arrière-petit-enfant'
}

export default function AkumbuTree({ onBack }: AkumbuTreeProps) {
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null)

  const fatherAkumbu = akumbuData.find(member => (member as ExtendedFamilyMember).role === 'père') || akumbuData[0]
  const motherAkumbu = akumbuData.find(member => (member as ExtendedFamilyMember).role === 'mère') || akumbuData[1]
  const akumbuHerself = akumbuData.find(member => 
    (member as ExtendedFamilyMember).role === 'mère' || 
    member.name.toLowerCase().includes('akumbu')
  ) || akumbuData[2]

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
    <div className="relative min-h-screen bg-gradient-to-br from-emerald-900/20 via-green-800/10 to-teal-900/20 p-6">
      {/* Header */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-300 via-green-400 to-teal-500 bg-clip-text text-transparent mb-2">
          Famille Akumbu
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 mx-auto rounded-full" />
        <p className="text-emerald-200/80 mt-4 text-lg font-light">
          Racines ancestrales et héritage familial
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
          {fatherAkumbu && (
            <motion.div className="flex flex-col items-center" variants={nodeVariants}>
              <div className="relative">
                <TreeNode member={fatherAkumbu} onSelect={setSelectedMember} />
                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-xs font-bold">P</span>
                </div>
              </div>
              <p className="text-emerald-300 text-sm mt-2 font-medium">Père</p>
            </motion.div>
          )}

          <motion.div
            className="flex flex-col items-center"
            variants={nodeVariants}
            whileHover={{ scale: 1.1 }}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
              <Heart className="w-6 h-6 text-white" fill="currentColor" />
            </div>
            <p className="text-rose-300 text-xs mt-1 font-light">Union</p>
          </motion.div>

          {motherAkumbu && (
            <motion.div className="flex flex-col items-center" variants={nodeVariants}>
              <div className="relative">
                <TreeNode member={motherAkumbu} onSelect={setSelectedMember} />
                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-xs font-bold">M</span>
                </div>
              </div>
              <p className="text-emerald-300 text-sm mt-2 font-medium">Mère</p>
            </motion.div>
          )}
        </div>

        {/* Lignes de connexion */}
        <div className="relative flex justify-center mb-8">
          <div className="w-48 h-px bg-gradient-to-r from-emerald-400/50 via-green-400 to-emerald-400/50" />
          <div className="absolute top-0 left-1/2 w-px h-16 bg-gradient-to-b from-green-400 to-emerald-500 transform -translate-x-1/2" />
        </div>

        {/* Akumbu - Centrée parfaitement */}
        {akumbuHerself && (
          <motion.div
            className="flex justify-center mt-25 "
            variants={nodeVariants}
          >
            <div className="flex flex-col items-center">
              <div className="relative flex justify-center items-center w-[120px] h-[120px] ">
                {/* Auréole spéciale pour Akumbu */}
                <motion.div
                  className="absolute w-full h-full rounded-full border-2 border-emerald-400/30 mb-9"
                  animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                
                {/* TreeNode centré */}
                <div className="relative z-10 transform scale-110">
                  <TreeNode 
                    member={akumbuHerself} 
                    onSelect={setSelectedMember}
                  />
                  <div className="absolute bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white/20">
                    <span className="text-white text-sm font-bold">A</span>
                  </div>
                </div>
              </div>
              <p className="text-emerald-200 text-lg mt-3 font-semibold">Akumbu</p>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent mt-1" />
            </div>
          </motion.div>
        )}

        {/* Informations supplémentaires */}
        <motion.div
          className="mt-10 text-center"
          variants={nodeVariants}
        >
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-emerald-400/20 p-6 max-w-md mx-auto">
            <h3 className="text-emerald-300 font-semibold mb-2">Lignée Akumbu</h3>
            <p className="text-emerald-200/80 text-sm leading-relaxed">
              Trois générations unies par les liens du sang et de l&apos;amour. 
              L&apos;héritage se transmet de parent à enfant, tissant l&apos;histoire familiale.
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
          className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold px-3 py-2 sm:px-4 sm:py-2 md:px-6 md:py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-1 sm:gap-2 group touch-manipulation min-h-[44px] min-w-[44px]"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform flex-shrink-0" />
          <span className="text-sm sm:text-base">Retour</span>
        </Button>
      </motion.div>

      {/* Éléments décoratifs */}
      <div className="absolute top-20 right-20 w-2 h-2 bg-emerald-400/30 rounded-full animate-pulse" />
      <div className="absolute bottom-32 left-16 w-1 h-1 bg-teal-400/40 rounded-full animate-ping" />
      <div className="absolute top-1/3 left-8 w-1.5 h-1.5 bg-green-400/25 rounded-full animate-pulse" />
    </div>
  )
}