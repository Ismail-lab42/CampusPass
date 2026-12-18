import { watch } from 'vue'
import { useNotificationsStore } from '../stores/notifications'
import { useBookingsStore } from '../stores/bookings'
import { useRepairsStore } from '../stores/repairs'
import { useVerificationStore } from '../stores/verification'

export function useNotificationWatchers() {
  const notes = useNotificationsStore()
  const bookings = useBookingsStore()
  const repairs = useRepairsStore()
  const verification = useVerificationStore()

  watch(
    () => bookings.bookings.length,
    (now, before) => {
      if (now > before) notes.add('Booking request sent for ' + bookings.bookings[0].room)
    }
  )

  watch(
    () => repairs.tickets.map((t) => t.id + ':' + t.status).join('|'),
    (now, before) => {
      const prev = Object.fromEntries(before.split('|').filter(Boolean).map((s) => s.split(':')))
      for (const t of repairs.tickets) {
        if (!(t.id in prev)) notes.add('Repair reported: ' + t.title)
        else if (prev[t.id] !== t.status) notes.add('Repair "' + t.title + '" is now ' + t.status)
      }
    }
  )

  watch(
    () => verification.requests.map((r) => r.id + ':' + r.status).join('|'),
    (now, before) => {
      const prev = Object.fromEntries(before.split('|').filter(Boolean).map((s) => s.split(':')))
      for (const r of verification.requests) {
        if (!(r.id in prev)) notes.add('Verification submitted: ' + r.document)
        else if (prev[r.id] !== r.status) notes.add('Verification for "' + r.document + '" is ' + r.status)
      }
    }
  )
}