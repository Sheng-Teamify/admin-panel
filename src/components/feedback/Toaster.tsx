import { CircleCheck } from 'lucide-react'

import { useToastStore } from '@/store/toastStore'

export function Toaster() {
  const message = useToastStore((s) => s.message)
  if (!message) return null
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      <div
        key={message}
        role="status"
        className="flex animate-fade-up items-center gap-2.5 rounded-full bg-ink py-3 pr-5 pl-4 type-label text-white shadow-raised"
      >
        <CircleCheck size={18} className="text-gold" />
        {message}
      </div>
    </div>
  )
}
