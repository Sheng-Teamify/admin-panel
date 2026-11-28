import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { TriangleAlert } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { IconTile } from '@/components/ui/Card'
import { TextArea } from '@/components/ui/TextArea'
import { TextField } from '@/components/ui/TextField'

import { DialogContext, type ConfirmOptions, type DialogApi, type PromptOptions } from './dialogContext'
import { Modal } from './Modal'

type ActiveDialog =
  | { kind: 'confirm'; options: ConfirmOptions; resolve: (value: boolean) => void }
  | { kind: 'prompt'; options: PromptOptions; resolve: (value: string | null) => void }

export function DialogProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<ActiveDialog | null>(null)

  const api = useMemo<DialogApi>(
    () => ({
      confirm: (options) => new Promise((resolve) => setActive({ kind: 'confirm', options, resolve })),
      prompt: (options) => new Promise((resolve) => setActive({ kind: 'prompt', options, resolve })),
    }),
    [],
  )

  return (
    <DialogContext.Provider value={api}>
      {children}
      {active?.kind === 'confirm' && (
        <ConfirmDialog
          options={active.options}
          onDone={(value) => {
            active.resolve(value)
            setActive(null)
          }}
        />
      )}
      {active?.kind === 'prompt' && (
        <PromptDialog
          options={active.options}
          onDone={(value) => {
            active.resolve(value)
            setActive(null)
          }}
        />
      )}
    </DialogContext.Provider>
  )
}

const dangerIcon = <IconTile icon={TriangleAlert} tone="danger" size={44} />

function ConfirmDialog({ options, onDone }: { options: ConfirmOptions; onDone: (value: boolean) => void }) {
  const cancel = useCallback(() => onDone(false), [onDone])
  return (
    <Modal
      title={options.title}
      icon={options.danger ? dangerIcon : undefined}
      onClose={cancel}
      footer={
        <>
          <Button onClick={cancel}>Cancel</Button>
          <Button variant={options.danger ? 'dangerFilled' : 'primary'} onClick={() => onDone(true)} autoFocus>
            {options.confirmLabel ?? 'Confirm'}
          </Button>
        </>
      }
    >
      {options.message && <p className="type-small text-muted">{options.message}</p>}
    </Modal>
  )
}

function PromptDialog({ options, onDone }: { options: PromptOptions; onDone: (value: string | null) => void }) {
  const [value, setValue] = useState(options.initialValue ?? '')
  const cancel = useCallback(() => onDone(null), [onDone])
  const trimmed = value.trim()
  const submit = () => trimmed && onDone(trimmed)

  return (
    <Modal
      title={options.title}
      icon={options.danger ? dangerIcon : undefined}
      onClose={cancel}
      footer={
        <>
          <Button onClick={cancel}>Cancel</Button>
          <Button variant={options.danger ? 'dangerFilled' : 'primary'} disabled={!trimmed} onClick={submit}>
            {options.confirmLabel ?? 'Save'}
          </Button>
        </>
      }
    >
      {options.multiline ? (
        <TextArea label={options.label} value={value} onChange={(e) => setValue(e.target.value)} autoFocus />
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            submit()
          }}
        >
          <TextField
            label={options.label}
            value={value}
            placeholder={options.placeholder}
            onChange={(e) => setValue(e.target.value)}
            autoFocus
          />
        </form>
      )}
      {options.note && <p className="type-caption">{options.note}</p>}
    </Modal>
  )
}
