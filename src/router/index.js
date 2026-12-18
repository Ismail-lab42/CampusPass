import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import LoginView from '../views/LoginView.vue'
import ProfileView from '../views/ProfileView.vue'
import ListingsView from '../views/ListingsView.vue'
import ListingDetailView from '../views/ListingDetailView.vue'
import MyBookingsView from '../views/MyBookingsView.vue'
import BookingRequestForm from '../components/BookingRequestForm.vue'
import ViewingSlotsView from '../views/ViewingSlotsView.vue'
import ReportRepairView from '../views/ReportRepairView.vue'
import RepairTrackingView from '../views/RepairTrackingView.vue'
import RepairListView from '../views/RepairListView.vue'
import CreateListingView from '../views/CreateListingView.vue'
import ReviewQueueView from '../views/ReviewQueueView.vue'
import VerificationView from '../views/VerificationView.vue'

const student = ['student']
const landlord = ['landlord']

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', component: LoginView },
    { path: '/profile', component: ProfileView, meta: { requiresAuth: true } },

    { path: '/listings', component: ListingsView, meta: { requiresAuth: true, roles: student } },
    { path: '/listings/:id', component: ListingDetailView, meta: { requiresAuth: true, roles: student } },
    { path: '/bookings', component: MyBookingsView, meta: { requiresAuth: true, roles: student } },
    { path: '/bookings/new', component: BookingRequestForm, meta: { requiresAuth: true, roles: student } },
    { path: '/viewings', component: ViewingSlotsView, meta: { requiresAuth: true, roles: student } },
    { path: '/repairs', component: ReportRepairView, meta: { requiresAuth: true, roles: student } },
    { path: '/repairs/:id', component: RepairTrackingView, props: true, meta: { requiresAuth: true, roles: student } },

    { path: '/my-rooms', component: CreateListingView, meta: { requiresAuth: true, roles: landlord } },
    { path: '/repair-list', component: RepairListView, meta: { requiresAuth: true, roles: landlord } },

    { path: '/queue', component: ReviewQueueView, meta: { requiresAuth: true, roles: ['moderator'] } },
    { path: '/verification', component: VerificationView, meta: { requiresAuth: true, roles: ['landlord', 'moderator'] } },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.user) return '/login'
  if (to.meta.roles && !to.meta.roles.includes(auth.user?.role)) return '/profile'
})

export default router