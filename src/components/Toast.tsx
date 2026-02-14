'use client'

import { useEffect } from 'react'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  type?: 'success' | 'error' | 'info'
  onClose: () => void
}

export function Toast({ message, type = 'info', onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  const icons = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info,
  }

  const Icon = icons[type]

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-in-right">
      <div className={cn(
        "flex items-center gap-3 px-6 py-4 rounded-2xl shadow-lg border backdrop-blur-sm",
        type === 'success' && "bg-green-50/90 border-green-200 text-green-800",
        type === 'error' && "bg-red-50/90 border-red-200 text-red-800",
        type === 'info' && "bg-blue-50/90 border-blue-200 text-blue-800"
      )}>
        <Icon className="w-5 h-5 flex-shrink-0" />
        <p className="font-medium text-sm">{message}</p>
        <button 
          onClick={onClose}
          className="ml-2 hover:opacity-70 transition-opacity p-1"
          aria-label="Close toast"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}