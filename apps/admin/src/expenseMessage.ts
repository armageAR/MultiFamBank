import type { ExpenseReport } from '@multifambank/api-client'
import { formatArs } from '@multifambank/ui'

/** The month's bank expenses as a WhatsApp message: each client's detail and subtotal, then the total. */
export function expenseMessage(report: ExpenseReport, monthLabel: string): string {
  // Days follow the bank's timezone, like the month the report covers.
  const day = new Intl.DateTimeFormat('es-AR', { day: '2-digit', month: '2-digit', timeZone: report.timezone })

  const clients = report.by_client.map((client) =>
    [
      `*${client.name.trim()}*`,
      ...client.expenses.map((expense) => {
        const description = expense.description?.replace(/\s+/g, ' ').trim() || 'Gasto'
        return `• ${day.format(new Date(expense.occurred_at))} ${description}: ${formatArs(expense.amount_ars)}`
      }),
      `Subtotal: *${formatArs(client.total_ars)}*`,
    ].join('\n'),
  )

  return [`*Gastos · ${monthLabel}*`, ...clients, `*TOTAL: ${formatArs(report.total_ars)}*`].join('\n\n')
}

/** Opens WhatsApp with the text ready; the person picks the contact or group there. */
export const whatsappUrl = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`
