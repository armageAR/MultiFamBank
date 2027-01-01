import { NumericFormat } from 'react-number-format'
import { TextField, type TextFieldProps } from './TextField'

interface AmountFieldProps extends Omit<TextFieldProps, 'value' | 'defaultValue' | 'type' | 'onChange' | 'inputMode'> {
  /** Plain decimal ("15000.5"), or empty. Read it with readAmount() before sending it. */
  value: string
  onValueChange: (value: string) => void
  /** Two for money, four for exchange rates. */
  decimals?: number
}

/**
 * An amount formatted as it is typed: "15.000,50". The thousands dots appear on their own, so a typed
 * dot is ignored; only the comma starts the decimals.
 */
export function AmountField({ value, onValueChange, decimals = 2, inputClassName = 'text-right', ...props }: AmountFieldProps) {
  return (
    <NumericFormat
      {...props}
      customInput={TextField}
      inputClassName={inputClassName}
      inputMode="decimal"
      value={value}
      valueIsNumericString
      thousandSeparator="."
      decimalSeparator=","
      allowedDecimalSeparators={[',']}
      decimalScale={decimals}
      allowNegative={false}
      onValueChange={(next, { source }) => {
        // It also fires when the value prop changes; only what the person types is a change.
        if (source === 'event') onValueChange(next.value)
      }}
    />
  )
}
