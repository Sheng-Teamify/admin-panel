import { RouterProvider } from 'react-router'

import { DialogProvider } from '@/components/feedback/DialogProvider'
import { Toaster } from '@/components/feedback/Toaster'
import { router } from '@/router'

export function App() {
  return (
    <DialogProvider>
      <RouterProvider router={router} />
      <Toaster />
    </DialogProvider>
  )
}
