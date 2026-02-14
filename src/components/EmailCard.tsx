'use client'

import { useState } from 'react'
import { cn, formatDate, truncateText } from '@/lib/utils'

interface Email {
  id: string
  from: string
  to: string
  subject: string
  date: string
  body: string
  attachments: string[]
  read: boolean
}

interface EmailCardProps {
  email: Email
  onDelete: (id: string) => void
  onClick: () => void
  delay?: number
}

export function EmailCard({ email, onDelete, onClick, delay = 0 }: EmailCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsDeleting(true)
    setTimeout(() => onDelete(email.id), 300)
  }

  return (
    <article
      className={cn(
        'bg-white border-4 border-black shadow-brutal p-6 cursor-pointer',
        'hover:shadow-brutal-lg hover:-translate-y-1 transition-all duration-200',
        'fade-in-up',
        isDeleting && 'opacity-0 -translate-x-full transition-all duration-300',
        !email.read && 'border-l-accent'
      )}
      style={{ '--delay': `${delay}ms` } as React.CSSProperties}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1 min-w-0 mr-4">
          <h3 className="font-bold text-lg leading-tight mb-1 truncate">
            {email.subject}
          </h3>
          <p className="text-sm text-muted font-medium truncate">
            From: {email.from}
          </p>
        </div>
        <button
          onClick={handleDelete}
          className="bg-red-500 border-2 border-black p-2 shadow-brutal-sm hover:translate-x-0.5 hover:-translate-y-0.5 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all"
          aria-label="Delete email"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <p className="text-sm text-muted mb-4 line-clamp-3">
        {truncateText(email.body, 120)}
      </p>
      
      <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
        <span className={cn(
          'px-2 py-1 border-2 border-black',
          email.attachments.length > 0 ? 'bg-yellow-300' : 'bg-gray-100'
        )}>
          {email.attachments.length > 0 ? `${email.attachments.length} Attachments` : 'No Attachments'}
        </span>
        <span className="text-muted">
          {formatDate(email.date)}
        </span>
      </div>
    </article>
  )
}