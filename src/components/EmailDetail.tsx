'use client'

import { cn, formatDate } from '@/lib/utils'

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

interface EmailDetailProps {
  email: Email
  onClose: () => void
  onExport: () => void
}

export function EmailDetail({ email, onClose, onExport }: EmailDetailProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white border-4 border-black shadow-brutal-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto fade-in-up">
        <div className="border-b-4 border-black p-6 flex justify-between items-center bg-cream">
          <h2 className="text-2xl font-bold truncate pr-4">{email.subject}</h2>
          <div className="flex gap-3">
            <button
              onClick={onExport}
              className="bg-accent border-4 border-black px-4 py-2 font-bold uppercase shadow-brutal-sm hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all"
            >
              Export
            </button>
            <button
              onClick={onClose}
              className="bg-black text-white border-4 border-black px-4 py-2 font-bold uppercase shadow-brutal-sm hover:bg-gray-800 transition-all"
            >
              Close
            </button>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border-4 border-black bg-cream">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-1">From</label>
              <p className="font-medium">{email.from}</p>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-1">To</label>
              <p className="font-medium">{email.to}</p>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-1">Date</label>
              <p className="font-medium">{formatDate(email.date)}</p>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-1">Attachments</label>
              <p className="font-medium">{email.attachments.join(', ') || 'None'}</p>
            </div>
          </div>
          
          <div className="prose max-w-none">
            <div className="whitespace-pre-wrap text-base leading-relaxed">
              {email.body}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}