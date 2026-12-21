import { defineStore } from 'pinia'
import { ref } from 'vue'
export const STEPS = ['Reported', 'Acknowledged', 'In Progress', 'Resolved', 'Closed']
export const CATEGORIES = ['Plumbing', 'Electrical', 'Furniture', 'Air-conditioning', 'Internet', 'Other']
export const useRepairsStore = defineStore('repairs', () => {
 const tickets = ref([
 {
 id: 1,
 title: 'Ceiling fan not working',
 room: 'Room A',
 urgency: 'high',
 category: 'Electrical',
 description: 'The fan stopped spinning and makes a buzzing noise.',
 preferredTime: 'Anytime',
 status: 'Resolved',
 history: [
 { status: 'Reported', time: '2026-12-05 09:10' },
 { status: 'Acknowledged', time: '2026-12-05 11:30' },
 { status: 'In Progress', time: '2026-12-06 10:00' },
 { status: 'Resolved', time: '2026-12-06 16:45' },
 ],
 comments: [
 {
 id: 1,
 author: 'Landlord',
 role: 'landlord',
 text: 'Replaced the capacitor today.',
 time: '2026-12-06 16:40',
 },
 ],
 },
 {
 id: 2,
 title: 'Leaking tap',
 room: 'Room B',
 urgency: 'medium',
 category: 'Plumbing',
 description: 'The bathroom tap drips all night.',
 preferredTime: 'Morning',
 status: 'In Progress',
 history: [
 { status: 'Reported', time: '2026-12-06 08:20' },
 { status: 'Acknowledged', time: '2026-12-06 09:00' },
 { status: 'In Progress', time: '2026-12-07 10:15' },
 ],
 comments: [],
 },
 ])
 function setStatus(id, status) {
 const t = tickets.value.find((x) => x.id === id)
 if (!t || t.status === status) return
 t.status = status
 t.history.push({ status, time: new Date().toLocaleString() })
 }
 function addTicket({ title, room, urgency, category, description, preferredTime, reportedBy }) {
 const id = Date.now()
 tickets.value.unshift({
 id,
 title,
 room,
 urgency,
 category,
 description,
 preferredTime,
 reportedBy,
 status: 'Reported',
 history: [{ status: 'Reported', time: new Date().toLocaleString() }],
 comments: [],
 })
 return id
 }
 function addComment(id, { author, role, text }) {
 const t = tickets.value.find((x) => x.id === id)
 if (!t || !text.trim()) return
 t.comments.push({ id: Date.now(), author, role, text: text.trim(), time: new Date().toLocaleString() })
 }
 return { tickets, setStatus, addTicket, addComment }
})
