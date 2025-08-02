'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Heart, Users, Search, ChevronDown, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { unionChildren, unionFounders, familyStats } from '@/lib/data/treedata'

// Utilisation de l'interface importée depuis votre fichier de données
interface FamilyMember {
  id: string
  name: string
  bio: string
  birthDate?: string
  deathDate?: string
  image: string
  children?: FamilyMember[]
  role?: 'arrière-grand-père' | 'arrière-grand-mère' | 'grand-père' | 'grand-mère' | 'père' | 'mère' | 'enfant' | 'petit-enfant' | 'arrière-petit-enfant'
  parentId?: string
  generation?: number
}

// Adaptation de la structure de données pour correspondre à l'interface
const familyData = {
  parents: {
    father: { 
      ...unionFounders.father,
      img: unionFounders.father.image,
      name: unionFounders.father.name,
      bio: unionFounders.father.bio
    },
    mother: { 
      ...unionFounders.mother,
      img: unionFounders.mother.image,
      name: unionFounders.mother.name,
      bio: unionFounders.mother.bio
    }
  },
  children: unionChildren.map(child => ({
    ...child,
    img: child.image,
    children: child.children?.map(grandchild => ({
      ...grandchild,
      img: grandchild.image,
      parent: child.name, // Ajout du parent pour le filtrage
      children: grandchild.children?.map(greatGrandchild => ({
        ...greatGrandchild,
        img: greatGrandchild.image,
        parent: grandchild.name // Ajout du parent pour le filtrage
      })) || []
    })) || []
  })),
  grandchildren: unionChildren
  .flatMap(child => child.children || [])
  .flatMap(grandchild => grandchild.children || [])
  .map(greatGrandchild => ({
    ...greatGrandchild,
    img: greatGrandchild.image,
    parent: greatGrandchild.parentId ? 
      (unionChildren.find(c => c.id === greatGrandchild.parentId)?.name ||
      unionChildren.flatMap(c => c.children || []).find(gc => gc.id === greatGrandchild.parentId)?.name) :
      ''
  }))
}

type ViewLevel = 'overview' | 'children' | 'grandchildren' | 'great-grandchildren'

interface UnionTreeProps {
  onBack: () => void
}

export default function UnionTree({ onBack }: UnionTreeProps) {
  const [currentLevel, setCurrentLevel] = useState<ViewLevel>('overview')
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedBranches, setExpandedBranches] = useState<Set<string>>(new Set())
  const [selectedParent, setSelectedParent] = useState<string | null>(null)

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    }
  }

  const toggleBranch = (memberName: string) => {
    const newExpanded = new Set(expandedBranches)
    if (newExpanded.has(memberName)) {
      newExpanded.delete(memberName)
    } else {
      newExpanded.add(memberName)
    }
    setExpandedBranches(newExpanded)
  }

  const MemberCard = ({ member, showChildren = false, level = 0 }: { 
    member: FamilyMember, 
    showChildren?: boolean, 
    level?: number 
  }) => (
    <motion.div
      className={`flex flex-col items-center ${level > 0 ? 'ml-8' : ''}`}
      variants={itemVariants}
      whileHover={{ scale: 1.05 }}
    >
      <div
        className="cursor-pointer group relative"
        onClick={() => setSelectedMember(member)}
      >
        <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-3 border-gradient-to-r from-amber-400 to-orange-500 shadow-lg group-hover:shadow-xl transition-all duration-300">
          <Image
            src={member.image || member.image || '/images/default.jpg'}
            alt={member.name}
            width={96}
            height={96}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-white text-xs">ℹ</span>
        </div>
      </div>
      <p className="mt-2 text-sm font-medium text-amber-200 text-center max-w-20">{member.name}</p>
      
      {showChildren && member.children && member.children.length > 0 && (
        <div className="mt-4">
          <button
            onClick={() => toggleBranch(member.name)}
            className="flex items-center gap-1 text-amber-300 hover:text-amber-200 transition-colors"
          >
            {expandedBranches.has(member.name) ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
            <span className="text-xs">{member.children.length} enfant{member.children.length > 1 ? 's' : ''}</span>
          </button>
          
          <AnimatePresence>
            {expandedBranches.has(member.name) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 flex flex-wrap gap-4 justify-center"
              >
                {member.children.map((child, index) => (
                  <MemberCard key={index} member={child} level={level + 1} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  )

  const LevelNavigation = () => (
    <div className="flex flex-wrap justify-center gap-2 mb-8">
      {[
        { key: 'overview', label: 'Vue d\'ensemble', icon: Heart },
        { key: 'children', label: `Enfants (${familyData.children.length})`, icon: Users },
        { key: 'grandchildren', label: `Petits-enfants (${familyStats.grandchildren})`, icon: Users },
        { key: 'great-grandchildren', label: `Arrière-petits-enfants (${familyStats.greatGrandchildren})`, icon: Users }
      ].map(({ key, label, icon: Icon }) => (
        <Button
          key={key}
          onClick={() => {
            setCurrentLevel(key as ViewLevel)
            setSelectedParent(null)
          }}
          className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm transition-all ${
            currentLevel === key
              ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg'
              : 'bg-white/10 text-amber-200 hover:bg-white/20'
          }`}
        >
          <Icon className="w-4 h-4" />
          {label}
        </Button>
      ))}
    </div>
  )

  const renderOverview = () => (
    <motion.div className="space-y-12" variants={containerVariants}>
      {/* Parents */}
      <div className="text-center">
        <h3 className="text-xl font-semibold text-amber-300 mb-6">Les Fondateurs</h3>
        <div className="flex justify-center items-center gap-8">
          <MemberCard member={familyData.parents.father} />
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
              <Heart className="w-6 h-6 text-white" fill="currentColor" />
            </div>
            <p className="text-rose-300 text-xs mt-1">Union</p>
          </div>
          <MemberCard member={familyData.parents.mother} />
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-amber-400/20 p-4 text-center">
          <div className="text-2xl font-bold text-amber-400">{familyStats.children}</div>
          <div className="text-amber-200/80 text-sm">Enfants</div>
        </div>
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-amber-400/20 p-4 text-center">
          <div className="text-2xl font-bold text-amber-400">{familyStats.grandchildren}</div>
          <div className="text-amber-200/80 text-sm">Petits-enfants</div>
        </div>
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-amber-400/20 p-4 text-center">
          <div className="text-2xl font-bold text-amber-400">{familyStats.greatGrandchildren}</div>
          <div className="text-amber-200/80 text-sm">Arrière-petits-enfants</div>
        </div>
      </div>
    </motion.div>
  )

  const renderChildren = () => (
    <motion.div variants={containerVariants}>
      <div className="mb-6">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Rechercher un enfant..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/10 border border-amber-400/30 rounded-full text-amber-200 placeholder-amber-400/60 focus:outline-none focus:border-amber-400"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {familyData.children
          .filter(child => child.name.toLowerCase().includes(searchTerm.toLowerCase()))
          .map((child, index) => (
            <MemberCard key={index} member={child} showChildren={true} />
          ))}
      </div>
    </motion.div>
  )

  const renderGrandchildren = () => {
    const parentsWithChildren = familyData.children.filter(child => child.children && child.children.length > 0)
    
    return (
      <motion.div variants={containerVariants}>
        <div className="mb-6">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Rechercher un parent..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-amber-400/30 rounded-full text-amber-200 placeholder-amber-400/60 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>
        
        <div className="text-center mb-4">
          <p className="text-amber-200/80">
            {selectedParent 
              ? `Petits-enfants de ${selectedParent}`
              : "Sélectionnez un parent pour voir ses enfants"}
          </p>
        </div>
        
        {!selectedParent ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {parentsWithChildren
              .filter(parent => parent.name.toLowerCase().includes(searchTerm.toLowerCase()))
              .map((parent, index) => (
                <motion.div 
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03 }}
                  className="cursor-pointer"
                  onClick={() => setSelectedParent(parent.name)}
                >
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-amber-400/20 p-4 text-center">
                    <div className="w-16 h-16 mx-auto bg-gradient-to-br from-amber-400/20 to-orange-500/20 rounded-full flex items-center justify-center border border-amber-400/30 mb-2">
                      <Users className="w-6 h-6 text-amber-400" />
                    </div>
                    <p className="text-sm font-medium text-amber-200">{parent.name}</p>
                    <p className="text-xs text-amber-400/80 mt-1">{parent.children?.length} enfant{parent.children?.length !== 1 ? 's' : ''}</p>
                  </div>
                </motion.div>
              ))}
          </div>
        ) : (
          <div>
            <button 
              onClick={() => setSelectedParent(null)}
              className="flex items-center gap-1 text-amber-400 hover:text-amber-300 mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Retour à la liste</span>
            </button>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {familyData.children
                .find(parent => parent.name === selectedParent)
                ?.children?.map((child, index) => (
                  <MemberCard key={index} member={child} />
                ))}
            </div>
          </div>
        )}
      </motion.div>
    )
  }

  const renderGreatGrandchildren = () => {
    const filteredGrandchildren = selectedParent
      ? familyData.grandchildren.filter(gc => gc.parent === selectedParent)
      : familyData.grandchildren
    
    return (
      <motion.div variants={containerVariants}>
        <div className="mb-6">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Rechercher un parent..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-amber-400/30 rounded-full text-amber-200 placeholder-amber-400/60 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>
        
        <div className="text-center mb-4">
          <p className="text-amber-200/80">
            {selectedParent 
              ? `Arrière-petits-enfants de ${selectedParent}`
              : "Sélectionnez un parent pour voir ses enfants"}
          </p>
        </div>
        
        {!selectedParent ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {familyData.children
              .flatMap(child => child.children || [])
              .filter(child => familyData.grandchildren.some(gc => gc.parent === child.name))
              .filter((child, index, self) => 
                self.findIndex(c => c.name === child.name) === index &&
                child.name.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((parent, index) => (
                <motion.div 
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03 }}
                  className="cursor-pointer"
                  onClick={() => setSelectedParent(parent.name)}
                >
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-amber-400/20 p-4 text-center">
                    <div className="w-16 h-16 mx-auto bg-gradient-to-br from-amber-400/20 to-orange-500/20 rounded-full flex items-center justify-center border border-amber-400/30 mb-2">
                      <Users className="w-6 h-6 text-amber-400" />
                    </div>
                    <p className="text-sm font-medium text-amber-200">{parent.name}</p>
                    <p className="text-xs text-amber-400/80 mt-1">
                      {familyData.grandchildren.filter(gc => gc.parent === parent.name).length} enfant
                      {familyData.grandchildren.filter(gc => gc.parent === parent.name).length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </motion.div>
              ))}
          </div>
        ) : (
          <div>
            <button 
              onClick={() => setSelectedParent(null)}
              className="flex items-center gap-1 text-amber-400 hover:text-amber-300 mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Retour à la liste</span>
            </button>
            
            {filteredGrandchildren.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {filteredGrandchildren.map((child, index) => (
                  <MemberCard key={index} member={child} />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-amber-200/80">
                Aucun arrière-petit-enfant enregistré pour ce parent
              </div>
            )}
          </div>
        )}
      </motion.div>
    )
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-amber-900/20 via-yellow-800/10 to-orange-900/20 p-6">
      {/* Header */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-500 bg-clip-text text-transparent mb-2">
          Enkoro ❤️ Akumbu
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto rounded-full" />
        <p className="text-amber-200/80 mt-4 text-lg font-light">
          Arbre Généalogique Interactif
        </p>
      </motion.div>

      {/* Navigation par niveaux */}
      <LevelNavigation />

      {/* Contenu selon le niveau */}
      <div className="max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentLevel + (selectedParent || '')}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={containerVariants}
          >
            {currentLevel === 'overview' && renderOverview()}
            {currentLevel === 'children' && renderChildren()}
            {currentLevel === 'grandchildren' && renderGrandchildren()}
            {currentLevel === 'great-grandchildren' && renderGreatGrandchildren()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Modal pour les détails */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              className="bg-gradient-to-br from-amber-900/90 to-orange-900/90 backdrop-blur-sm rounded-2xl border border-amber-400/30 p-6 max-w-md w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <Image
                  src={selectedMember.image || selectedMember.image || '/images/default.jpg'}
                  alt={selectedMember.name}
                  width={200}
                  height={200}
                  className="w-32 h-32 rounded-full mx-auto mb-4 border-2 border-amber-400"
                />
                <h3 className="text-xl font-bold text-amber-200 mb-2">{selectedMember.name}</h3>
                <p className="text-amber-200/80 text-sm leading-relaxed">{selectedMember.bio}</p>
                
                {selectedMember.children && selectedMember.children.length > 0 && (
                  <div className="mt-4">
                    <p className="text-amber-400 text-sm font-medium">
                      {selectedMember.children.length} enfant{selectedMember.children.length !== 1 ? 's' : ''}:
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 mt-2">
                      {selectedMember.children.map((child, index) => (
                        <span key={index} className="text-xs bg-amber-900/30 px-2 py-1 rounded-full">
                          {child.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bouton retour */}
      <motion.div
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-6 md:left-8 z-40"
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

      {/* Éléments décoratifs */}
      <div className="absolute top-20 right-20 w-2 h-2 bg-amber-400/30 rounded-full animate-pulse" />
      <div className="absolute bottom-32 left-16 w-1 h-1 bg-yellow-400/40 rounded-full animate-ping" />
      <div className="absolute top-1/3 left-8 w-1.5 h-1.5 bg-orange-400/25 rounded-full animate-pulse" />
    </div>
  )
}