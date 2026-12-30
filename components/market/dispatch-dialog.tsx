'use client'

import type { ReactNode } from 'react'
import { Dialog } from '@base-ui/react/dialog'

export function DispatchDialog({
  open,
  onClose,
  icon,
  title,
  description,
  children,
}: {
  open: boolean
  onClose: () => void
  icon: ReactNode
  title: string
  description: ReactNode
  children: ReactNode
}) {
  return (
    <Dialog.Root open={open} onOpenChange={(nextOpen) => { if (!nextOpen) onClose() }}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-[#0b1f38]/60" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl bg-white p-6 text-center shadow-2xl">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">{icon}</span>
          <Dialog.Title className="mt-4 text-xl font-black text-[#12355f]">{title}</Dialog.Title>
          <Dialog.Description className="mt-3 text-sm leading-6 text-slate-600">{description}</Dialog.Description>
          <div className="mt-6 flex flex-col gap-2">{children}</div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
