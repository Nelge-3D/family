'use client'
import { FamilyMember } from '@/lib/data/treedata'
import Image from 'next/image'

export default function FamilyModal({ member, onClose }: {
  member: FamilyMember,
  onClose: () => void
}) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
      <div className="bg-white text-black rounded-xl p-6 max-w-md w-full">
        <h2 className="text-xl font-bold mb-2">{member.name}</h2>
        <Image
          src={member.image}
          alt={member.name}
          width={200}
          height={200}
          className="rounded-lg mb-4"
        />
        <p className="mb-2">{member.bio}</p>
        {member.birthDate && <p className="text-sm">Né(e) : {member.birthDate}</p>}
        {member.deathDate && <p className="text-sm">Décédé(e) : {member.deathDate}</p>}
        <button
          onClick={onClose}
          className="mt-4 px-4 py-2 bg-gold text-black rounded"
        >Fermer</button>
      </div>
    </div>
  )
}