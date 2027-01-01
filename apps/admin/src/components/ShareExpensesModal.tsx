import type { ExpenseReport } from '@multifambank/api-client'
import { Alert, Button, Modal } from '@multifambank/ui'
import { useState } from 'react'
import { expenseMessage, whatsappUrl } from '../expenseMessage'

interface ShareExpensesModalProps {
  report: ExpenseReport
  monthLabel: string
  /** The month is not over yet, so more expenses may come. */
  unfinished: boolean
  onClose: () => void
}

/** The month's expenses as a message to review, adjust and send by WhatsApp. */
export function ShareExpensesModal({ report, monthLabel, unfinished, onClose }: ShareExpensesModalProps) {
  const [text, setText] = useState(() => expenseMessage(report, monthLabel))
  const [copy, setCopy] = useState<'idle' | 'copied' | 'failed'>('idle')

  return (
    <Modal title="Enviar gastos por WhatsApp" onClose={onClose}>
      {unfinished && <Alert tone="warning">El mes todavía no terminó: puede haber más gastos.</Alert>}
      <label className="flex flex-col gap-1 text-sm text-gray-700">
        Mensaje (lo podés editar antes de enviarlo)
        <textarea
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            setCopy('idle')
          }}
          rows={14}
          className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-base text-gray-900 focus-visible:outline-2 focus-visible:outline-emerald-500"
        />
      </label>
      <Button disabled={!text.trim()} onClick={() => window.open(whatsappUrl(text), '_blank', 'noopener')}>
        Abrir WhatsApp
      </Button>
      <Button
        variant="secondary"
        disabled={!text.trim()}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text)
            setCopy('copied')
          } catch {
            setCopy('failed')
          }
        }}
      >
        {copy === 'copied' ? 'Copiado' : 'Copiar mensaje'}
      </Button>
      {copy === 'failed' && <Alert tone="error">No se pudo copiar. Seleccioná el texto y copialo a mano.</Alert>}
    </Modal>
  )
}
