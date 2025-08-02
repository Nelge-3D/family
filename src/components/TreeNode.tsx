'use client'
import Image from 'next/image'
import { FamilyMember } from '@/lib/data/treedata'

export default function TreeNode({ member, onSelect }: {
  member: FamilyMember,
  onSelect: (m: FamilyMember) => void
}) {
  return (
    <div
      className="cursor-pointer hover:scale-105 transition-transform duration-300 text-center"
      onClick={() => onSelect(member)}
    >
      <Image
        src={member.image}
        alt={member.name}
        width={100}
        height={100}
        className="rounded-full border-2 border-gold"
      />
      <p className="mt-2 font-semibold text-white">{member.name}</p>
    </div>
  )
}