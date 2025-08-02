export interface FamilyMember {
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

// Les arrière-grands-parents (génération -2)
export const greatGrandparents = {
  // Côté Akumbu
  akumbu: {
    father: {
      id: '2',
      name: 'Baba Zangue',
      bio: 'Père d\'Akumbu, arrière-grand-père paternel',
      birthDate: '1920',
      image: '/images/ebamangoye.png',
      role: 'arrière-grand-père' as const,
      generation: -2
    },
    mother: {
      id: '1',
      name: 'Mama Fatu',
      bio: 'Mère d\'Akumbu, arrière-grand-mère paternelle',
      birthDate: '1925',
      image: '/images/mere.png',
      role: 'arrière-grand-mère' as const,
      generation: -2
    }
  },
  // Côté Enkoro
  enkoro: {
    father: {
      id: '5',
      name: 'Grand-père Enkoro',
      bio: 'Père d\'Enkoro, arrière-grand-père maternel',
      birthDate: '1927',
      image: '/images/arriere-grandpere-enkoro.png',
      role: 'arrière-grand-père' as const,
      generation: -2
    },
    mother: {
      id: '4',
      name: 'Mère Enkoro',
      bio: 'Mère d\'Enkoro, arrière-grand-mère maternelle',
      birthDate: '1930',
      image: '/images/arriere-grandmere-enkoro.png',
      role: 'arrière-grand-mère' as const,
      generation: -2
    }
  }
}

// Les grands-parents / fondateurs de l'union (génération -1)
export const unionFounders = {
  father: {
    id: '6',
    name: 'Daniel Enkoro',
    bio: 'Patriarche de la famille, époux d\'Akumbu, fils de Grand-père Enkoro',
    birthDate: '1927',
    image: '/images/enkoro.png',
    role: 'père' as const,
    parentId: '5', // Fils de Grand-père Enkoro
    generation: -1
  },
  mother: {
    id: '3',
    name: 'Fabienne Akumbu',
    bio: 'Matriarche de la famille, épouse d\'Enkoro, fille de Baba Zangue',
    birthDate: '1920',
    image: '/images/akumbu.png',
    role: 'mère' as const,
    parentId: '2', // Fille de Baba Zangue
    generation: -1
  }
}

// Les 8 enfants de l'union Enkoro-Akumbu (génération 0)
export const unionChildren: FamilyMember[] = [
  {
    id: 'child-1',
    name: 'Louis Pascal',
    bio: 'Premier enfant de Daniel et Fabienne',
    birthDate: '1948',
    image: '/images/louis.jpg',
    role: 'enfant',
    parentId: 'union', // Enfant de l'union
    generation: 0,
    children: [
      {
        id: 'grandchild-1',
        name: 'Audrey',
        bio: 'Petite-fille',
        image: '/images/audrey.jpg',
        role: 'petit-enfant',
        parentId: 'child-1',
        generation: 1,
        children: [
          {
            id: 'great-grandchild-1',
            name: 'Kj',
            bio: 'Arrière-petit-fils',
            image: '/images/default.jpg',
            role: 'arrière-petit-enfant',
            parentId: 'grandchild-1',
            generation: 2
          }
        ]
      },
      {
        id: 'grandchild-2',
        name: 'Michael',
        bio: 'Petit-fils',
        image: '/images/michael.jpg',
        role: 'petit-enfant',
        parentId: 'child-1',
        generation: 1,
        children: [
          {
            id: 'great-grandchild-2',
            name: 'Marveene',
            bio: 'Arrière-petit-fils',
            image: '/images/default.jpg',
            role: 'arrière-petit-enfant',
            parentId: 'grandchild-2',
            generation: 2
          },
          {
            id: 'great-grandchild-3',
            name: 'Giami',
            bio: 'Arrière-petit-fils',
            image: '/images/default.jpg',
            role: 'arrière-petit-enfant',
            parentId: 'grandchild-2',
            generation: 2
          }
        ]
      },
      {
        id: 'grandchild-3',
        name: 'Nelly',
        bio: 'Petite-fille',
        image: '/images/nelly.jpg',
        role: 'petit-enfant',
        parentId: 'child-1',
        generation: 1
      },
      {
        id: 'grandchild-4',
        name: 'Elli',
        bio: 'Petit-fils',
        image: '/images/elli.jpg',
        role: 'petit-enfant',
        parentId: 'child-1',
        generation: 1
      }
    ]
  },
  {
    id: 'child-2',
    name: 'Colette',
    bio: 'Deuxième enfant de Daniel et Fabienne',
    birthDate: '1950',
    image: '/images/colette.jpg',
    role: 'enfant',
    parentId: 'union',
    generation: 0,
    children: [
      {
        id: 'grandchild-5',
        name: 'Bethy',
        bio: 'Petite-fille',
        image: '/images/bethy.jpg',
        role: 'petit-enfant',
        parentId: 'child-2',
        generation: 1,
        children: [
          {
            id: 'great-grandchild-4',
            name: 'Andou',
            bio: 'Arrière-petite-fille',
            image: '/images/default.jpg',
            role: 'arrière-petit-enfant',
            parentId: 'grandchild-5',
            generation: 2
          },
          {
            id: 'great-grandchild-5',
            name: 'Daniel',
            bio: 'Arrière-petit-fils',
            image: '/images/default.jpg',
            role: 'arrière-petit-enfant',
            parentId: 'grandchild-5',
            generation: 2
          }
        ]
      },
      {
        id: 'grandchild-6',
        name: 'Epalie',
        bio: 'Petite-fille',
        image: '/images/epalie.jpg',
        role: 'petit-enfant',
        parentId: 'child-2',
        generation: 1
      },
      {
        id: 'grandchild-7',
        name: 'Bienvenue',
        bio: 'Petite-fille',
        image: '/images/bienvenue.jpg',
        role: 'petit-enfant',
        parentId: 'child-2',
        generation: 1
      },
      {
        id: 'grandchild-8',
        name: 'Laetitia',
        bio: 'Petite-fille',
        image: '/images/laetitia.jpg',
        role: 'petit-enfant',
        parentId: 'child-2',
        generation: 1
      },
      {
        id: 'grandchild-9',
        name: 'Anouchka',
        bio: 'Petite-fille',
        image: '/images/anouchka.jpg',
        role: 'petit-enfant',
        parentId: 'child-2',
        generation: 1
      },
      {
        id: 'grandchild-10',
        name: 'Choupette',
        bio: 'Petite-fille',
        image: '/images/choupette.jpg',
        role: 'petit-enfant',
        parentId: 'child-2',
        generation: 1
      },
      {
        id: 'grandchild-11',
        name: 'Farel',
        bio: 'Petit-fils',
        image: '/images/farel.jpg',
        role: 'petit-enfant',
        parentId: 'child-2',
        generation: 1
      }
    ]
  },
  {
    id: 'child-3',
    name: 'Mvoua',
    bio: 'Troisième enfant de Daniel et Fabienne',
    birthDate: '1952',
    image: '/images/mvoua.jpg',
    role: 'enfant',
    parentId: 'union',
    generation: 0,
    children: [
      {
        id: 'grandchild-12',
        name: 'Frida',
        bio: 'Petite-fille',
        image: '/images/frida.jpg',
        role: 'petit-enfant',
        parentId: 'child-3',
        generation: 1
      },
      {
        id: 'grandchild-13',
        name: 'Dan',
        bio: 'Petit-fils',
        image: '/images/Dan.jpg',
        role: 'petit-enfant',
        parentId: 'child-3',
        generation: 1
      },
      {
        id: 'grandchild-14',
        name: 'Rodnel',
        bio: 'Petit-fils',
        image: '/images/rodnel.jpg',
        role: 'petit-enfant',
        parentId: 'child-3',
        generation: 1
      },
      {
        id: 'grandchild-15',
        name: 'Tito',
        bio: 'Petit-fils',
        image: '/images/tito.jpg',
        role: 'petit-enfant',
        parentId: 'child-3',
        generation: 1
      }
    ]
  },
  {
    id: 'child-4',
    name: 'Yolande',
    bio: 'Quatrième enfant de Daniel et Fabienne',
    birthDate: '1954',
    image: '/images/yolande.jpg',
    role: 'enfant',
    parentId: 'union',
    generation: 0,
    children: [
      {
        id: 'grandchild-16',
        name: 'Marina',
        bio: 'Petite-fille',
        image: '/images/marina.jpg',
        role: 'petit-enfant',
        parentId: 'child-4',
        generation: 1
      },
      {
        id: 'grandchild-17',
        name: 'Axel',
        bio: 'Petit-fils',
        image: '/images/Axel.jpg',
        role: 'petit-enfant',
        parentId: 'child-4',
        generation: 1
      },
      {
        id: 'grandchild-18',
        name: 'Steven',
        bio: 'Petit-fils',
        image: '/images/steven.jpg',
        role: 'petit-enfant',
        parentId: 'child-4',
        generation: 1
      }
    ]
  },
  {
    id: 'child-5',
    name: 'Odile',
    bio: 'Cinquième enfant de Daniel et Fabienne',
    birthDate: '1956',
    image: '/images/odile.jpg',
    role: 'enfant',
    parentId: 'union',
    generation: 0,
    children: [
      {
        id: 'grandchild-19',
        name: 'Christ',
        bio: 'Petit-fils',
        image: '/images/christ.jpg',
        role: 'petit-enfant',
        parentId: 'child-5',
        generation: 1
      },
      {
        id: 'grandchild-20',
        name: 'Vanessa',
        bio: 'Petite-fille',
        image: '/images/vanessa.jpg',
        role: 'petit-enfant',
        parentId: 'child-5',
        generation: 1
      },
      {
        id: 'grandchild-21',
        name: 'Carla',
        bio: 'Petite-fille',
        image: '/images/carla.jpg',
        role: 'petit-enfant',
        parentId: 'child-5',
        generation: 1
      },
      {
        id: 'grandchild-22',
        name: 'Esther',
        bio: 'Petite-fille',
        image: '/images/esther.jpg',
        role: 'petit-enfant',
        parentId: 'child-5',
        generation: 1
      }
    ]
  },
  {
    id: 'child-6',
    name: 'Florence',
    bio: 'Sixième enfant de Daniel et Fabienne',
    birthDate: '1958',
    image: '/images/florence.jpg',
    role: 'enfant',
    parentId: 'union',
    generation: 0,
    children: [
      {
        id: 'grandchild-23',
        name: 'Clency',
        bio: 'Petit-fils',
        image: '/images/clency.jpg',
        role: 'petit-enfant',
        parentId: 'child-6',
        generation: 1
      },
      {
        id: 'grandchild-24',
        name: 'Thaumy',
        bio: 'Petit-fils',
        image: '/images/thaumy.jpg',
        role: 'petit-enfant',
        parentId: 'child-6',
        generation: 1
      }
    ]
  },
  {
    id: 'child-7',
    name: 'Noelle Sandra',
    bio: 'Septième enfant de Daniel et Fabienne',
    birthDate: '1960',
    image: '/images/noelle.jpg',
    role: 'enfant',
    parentId: 'union',
    generation: 0,
    children: [
      {
        id: 'grandchild-25',
        name: 'Kevinn Timothee',
        bio: 'Petit-fils',
        image: '/images/kevinn.jpg',
        role: 'petit-enfant',
        parentId: 'child-7',
        generation: 1
      },
      {
        id: 'grandchild-26',
        name: 'Yohann Caleb',
        bio: 'Petit-fils',
        image: '/images/yahann.jpg',
        role: 'petit-enfant',
        parentId: 'child-7',
        generation: 1
      },
      {
        id: 'grandchild-27',
        name: 'Louis-Gériel',
        bio: 'Petit-fils',
        image: '/images/louisgeriel.jpg',
        role: 'petit-enfant',
        parentId: 'child-7',
        generation: 1
      }
    ]
  },
  {
    id: 'child-8',
    name: 'Brigitte',
    bio: 'Huitième enfant de Daniel et Fabienne',
    birthDate: '1962',
    image: '/images/brigitte.jpg',
    role: 'enfant',
    parentId: 'union',
    generation: 0,
    children: [
      {
        id: 'grandchild-28',
        name: 'Moïsia',
        bio: 'Petite-fille',
        image: '/images/moisa.jpg',
        role: 'petit-enfant',
        parentId: 'child-8',
        generation: 1
      },
      {
        id: 'grandchild-29',
        name: 'Raphaelle',
        bio: 'Petite-fille',
        image: '/images/raphaelle.jpg',
        role: 'petit-enfant',
        parentId: 'child-8',
        generation: 1
      }
    ]
  }
]

// Fonction utilitaire pour obtenir les enfants d'un membre
export const getChildrenByParentId = (parentId: string): FamilyMember[] => {
  // Cas spécial pour l'union
  if (parentId === 'union') {
    return unionChildren
  }
  
  // Recherche récursive dans toute la structure
  const findChildren = (members: FamilyMember[]): FamilyMember[] => {
    let result: FamilyMember[] = []
    
    for (const member of members) {
      if (member.id === parentId && member.children) {
        return member.children
      }
      
      if (member.children) {
        const found = findChildren(member.children)
        if (found.length > 0) {
          return found
        }
      }
    }
    
    return result
  }
  
  return findChildren(unionChildren)
}

// Fonction utilitaire pour obtenir tous les descendants d'un membre
export const getDescendantsByParentId = (parentId: string): FamilyMember[] => {
  const directChildren = getChildrenByParentId(parentId)
  const allDescendants = [...directChildren]
  
  directChildren.forEach(child => {
    allDescendants.push(...getDescendantsByParentId(child.id))
  })
  
  return allDescendants
}

// Statistiques de la famille
export const familyStats = {
  greatGrandparents: 4,
  grandparents: 2, // Daniel et Fabienne
  children: unionChildren.length,
  grandchildren: unionChildren.reduce((acc, child) => acc + (child.children?.length || 0), 0),
  greatGrandchildren: unionChildren
    .flatMap(child => child.children || [])
    .reduce((acc, grandchild) => acc + (grandchild.children?.length || 0), 0),
  totalMembers: 4 + 2 + unionChildren.length + 
    unionChildren.reduce((acc, child) => acc + (child.children?.length || 0), 0) +
    unionChildren
      .flatMap(child => child.children || [])
      .reduce((acc, grandchild) => acc + (grandchild.children?.length || 0), 0)
}

// Fonction pour obtenir les membres par génération
export const getMembersByGeneration = (generation: number): FamilyMember[] => {
  switch (generation) {
    case -2:
      return [
        greatGrandparents.akumbu.father,
        greatGrandparents.akumbu.mother,
        greatGrandparents.enkoro.father,
        greatGrandparents.enkoro.mother
      ]
    case -1:
      return [unionFounders.father, unionFounders.mother]
    case 0:
      return unionChildren
    case 1:
      return unionChildren.flatMap(child => child.children || [])
    case 2:
      return unionChildren
        .flatMap(child => child.children || [])
        .flatMap(grandchild => grandchild.children || [])
    default:
      return []
  }
}

// Fonction de recherche
export const searchFamilyMembers = (searchTerm: string): FamilyMember[] => {
  const allMembers = [
    greatGrandparents.akumbu.father,
    greatGrandparents.akumbu.mother,
    greatGrandparents.enkoro.father,
    greatGrandparents.enkoro.mother,
    unionFounders.father,
    unionFounders.mother,
    ...unionChildren,
    ...unionChildren.flatMap(child => child.children || []),
    ...unionChildren
      .flatMap(child => child.children || [])
      .flatMap(grandchild => grandchild.children || [])
  ]
  
  return allMembers.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.bio.toLowerCase().includes(searchTerm.toLowerCase())
  )
}

// Fonction pour obtenir la lignée complète d'un membre
export const getFullLineage = (memberId: string): FamilyMember[] => {
  const allMembers = searchFamilyMembers('')
  const member = allMembers.find(m => m.id === memberId)
  if (!member) return []

  const lineage: FamilyMember[] = [member]
  
  // Remonter aux parents
  let currentMember = member
  while (currentMember.parentId) {
    const parent = allMembers.find(m => m.id === currentMember.parentId)
    if (parent) {
      lineage.unshift(parent)
      currentMember = parent
    } else {
      break
    }
  }
  
  return lineage
}

// Données originales pour compatibilité
export const akumbuData: FamilyMember[] = [
  greatGrandparents.akumbu.mother,  // Mama Fatu
  greatGrandparents.akumbu.father,  // Baba Zangue
  unionFounders.mother              // Fabienne (Akumbu)
]

export const enkoroData: FamilyMember[] = [
  greatGrandparents.enkoro.mother,  // Mère Enkoro
  greatGrandparents.enkoro.father,  // Grand-père Enkoro
  unionFounders.father              // Daniel Enkoro
]