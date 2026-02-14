"use client";

import { useEffect } from "react";
import { cn, formatDate } from "@/lib/utils";
import { Email } from "@/app/page";

interface EmailViewerProps {
  email: Email | null;
  onClose: () => void;
}

export function EmailViewer({ email, onClose }: EmailViewerProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  if (!email) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-gray-900 border border-cyan-500/50 rounded-lg shadow-[0_0_40px_rgba(6,182,212,0.4)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-cyan-500/30 bg-gray-900/90">
          <h2 className="text-xl font-bold text-cyan-400 truncate pr-4">
            {email.subject}
          </h2>
          <button
            onClick={onClose}
            className="text-cyan-200 hover:text-cyan-400 p-2 rounded-lg hover:bg-cyan-500/20 transition-all active:scale-95"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-6 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
              <span className="text-cyan-500 font-semibold">From:</span>
              <p className="text-cyan-100 break-all">{email.from}</p>
            </div>
            <div className="space-y-1">
              <span className="text-cyan-500 font-semibold">To:</span>
              <p className="text-cyan-100 break-all">{email.to}</p>
            </div>
            <div className="space-y-1">
              <span className="text-cyan-500 font-semibold">Date:</span>
              <p className="text-cyan-100">{formatDate(email.date)}</p>
            </div>
            <div className="space-y-1">
              <span className="text-cyan-500 font-semibold">Message ID:</span>
              <p className="text-cyan-100/70 text-xs break-all font-mono">{email.id}</p>
            </div>
          </div>
          
          <div className="border-t border-cyan-500/20 pt-4">
            <div className="prose prose-invert max-w-none">
              <pre className="whitespace-pre-wrap font-mono text-cyan-100/90 text-sm leading-relaxed bg-black/30 p-4 rounded-lg border border-cyan-500/20">
                {email.body}
              </pre>
            </div>
          </div>
          
          {email.attachments > 0 && (
            <div className="border-t border-cyan-500/20 pt-4">
              <h4 className="text-cyan-400 font-semibold mb-2">Attachments ({email.attachments})</h4>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded text-xs border border-pink-500/30">
                  File data embedded
                </span>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-4 border-t border-cyan-500/30 bg-gray-900/90 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-cyan-300 hover:text-cyan-100 border border-cyan-500/50 rounded-lg hover:bg-cyan-500/20 transition-all active:scale-95"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}