import type { ExchangeRates, OperationType } from '@multifambank/api-client'
import { suggestedRate, type OperationDraft } from '../operationDraft'
import { AmountField, formatArs, operationLabels, SelectField, TextField, toAmountInput } from '@multifambank/ui'

interface Props {
  draft: OperationDraft
  onChange: (draft: OperationDraft) => void
  errors: Record<string, string>
  rates?: ExchangeRates
  disabled?: boolean
  dateHint?: string
}

export function OperationFields({ draft, onChange, errors, rates, disabled, dateHint }: Props) {
  const set = (changes: Partial<OperationDraft>) => onChange({ ...draft, ...changes })
  const isExpense = draft.type === 'expense'

  return (
    <>
      <SelectField
        label="Tipo"
        value={draft.type}
        disabled={disabled}
        error={errors.type}
        onChange={(e) => {
          const type = e.target.value as OperationType
          // An untouched suggestion follows the type (deposit blue sell, withdrawal blue buy);
          // a rate the administrator typed is kept.
          const untouched = !draft.rate || draft.rate === toAmountInput(suggestedRate(draft.type, rates))
          set({ type, rate: type === 'expense' ? '' : untouched ? toAmountInput(suggestedRate(type, rates)) : draft.rate })
        }}
      >
        {(Object.keys(operationLabels) as OperationType[]).map((type) => (
          <option key={type} value={type}>
            {operationLabels[type].admin} · {operationLabels[type].source.admin}
          </option>
        ))}
      </SelectField>
      <AmountField
        label="Monto en pesos"
        placeholder="Ej: 15.000"
        value={draft.amount}
        disabled={disabled}
        error={errors.amount_ars}
        onValueChange={(amount) => set({ amount })}
      />
      <TextField
        label={isExpense ? 'Comentario (obligatorio)' : 'Comentario'}
        placeholder={isExpense ? 'Para qué es la plata' : 'Opcional'}
        maxLength={255}
        value={draft.description}
        disabled={disabled}
        error={errors.description}
        onChange={(e) => set({ description: e.target.value })}
      />
      {!isExpense && (
        <AmountField
          label="Cotización (ARS por USD)"
          decimals={4}
          value={draft.rate}
          disabled={disabled}
          error={errors.exchange_rate}
          hint={rates ? `Blue compra ${formatArs(rates.blue.buy)} · venta ${formatArs(rates.blue.sell)}` : undefined}
          onValueChange={(rate) => set({ rate })}
        />
      )}
      <TextField
        label="Fecha de la operación"
        type="datetime-local"
        value={draft.occurredAt}
        disabled={disabled}
        error={errors.occurred_at}
        hint={dateHint}
        onChange={(e) => set({ occurredAt: e.target.value })}
      />
    </>
  )
}
