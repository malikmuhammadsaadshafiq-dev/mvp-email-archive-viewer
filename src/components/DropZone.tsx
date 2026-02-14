'use client'

import { useState, useCallback } from 'react'
import { cn } from '@/lib/utils'

interface DropZoneProps {
  onFilesDrop: (files: File[]) => void
}

export function DropZone({ onFilesDrop }: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = Array.from(e.dataTransfer.files).filter(
      file => file.name.endsWith('.eml') || file.name.endsWith('.mbox')
    )
    
    if (files.length > 0) {
      onFilesDrop(files)
    }
  }, [onFilesDrop])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).filter(
      file => file.name.endsWith('.eml') || file.name.endsWith('.mbox')
    )
    
    if (files.length > 0) {
      onFilesDrop(files)
    }
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        'border-4 border-dashed border-black p-12 text-center transition-all duration-200',
        'bg-white shadow-brutal relative',
        isDragging && 'bg-accent/10 border-accent shadow-brutal-lg scale-105'
      )}
    >
      <div className="space-y-4 pointer-events-none">
        <div className="w-16 h-16 mx-auto bg-accent border-4 border-black shadow-brutal-sm flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
        </div>
        <div>
          <p className="text-lg font-bold mb-2">Drop .eml or .mbox files here</p>
          <p className="text-muted text-sm">or click to browse your files</p>
        </div>
      </div>
      <input
        type="file"
        accept=".eml,.mbox"
        multiple
        onChange={handleFileInput}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
    </div>
  )
}