import { watch } from 'vue'
import { useNotificationsStore } from '../stores/notifications'
import { useBookingsStore } from '../stores/bookings'
import { useRepairsStore } from '../stores/repairs'
import { useVerificationStore } from '../stores/verification'

function toMap(text) {
  return Object.fromEntries(text.split('|').filter(Boolean).map((s) => s.split(':')))
}

export function useNotificationWatchers() {
  const notes = useNotificationsStore()
  const bookings = useBookingsStore()
  const repairs = useRepairsStore()
  const verification = useVerificationStore()

  // a new booking request was sent
  watch(
    () => bookings.bookings.length,
    (now, before) => {
      if (now > before) notes.add('Booking request sent for ' + bookings.bookings[0].room)
    }
  )

  // a landlord accepted or declined a booking
  watch(
    () => bookings.bookings.map((b) => b.id + ':' + b.status).join('|'),
    (now, before) => {
      const prev = toMap(before)
      for (const b of bookings.bookings) {
        if (b.id in prev && prev[b.id] !== b.status) {
          notes.add('Your booking for ' + b.room + ' was ' + b.status)
        }
      }
    }
  )

  // repair tickets reported or moved to a new status
  watch(
    () => repairs.tickets.map((t) => t.id + ':' + t.status).join('|'),
    (now, before) => {
      const prev = toMap(before)
      for (const t of repairs.tickets) {
        if (!(t.id in prev)) notes.add('Repair reported: ' + t.title)
        else if (prev[t.id] !== t.status) notes.add('Repair "' + t.title + '" is now ' + t.status)
      }
    }
  )

  // landlord verification submitted or decided
  watch(
    () => verification.requests.map((r) => r.id + ':' + r.status).join('|'),
    (now, before) => {
      const prev = toMap(before)
      for (const r of verification.requests) {
        if (!(r.id in prev)) notes.add('Verification submitted: ' + r.document)
        else if (prev[r.id] !== r.status) notes.add('Verification for "' + r.document + '" is ' + r.status)
      }
    }
  )
}