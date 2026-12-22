import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import LoginView from '../views/LoginView.vue'
import HomeView from '../views/HomeView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import ProfileView from '../views/ProfileView.vue'
import ListingsView from '../views/ListingsView.vue'
import ListingDetailView from '../views/ListingDetailView.vue'
import MyBookingsView from '../views/MyBookingsView.vue'
import BookingRequestForm from '../components/BookingRequestForm.vue'
import BookingRequestsView from '../views/BookingRequestsView.vue'
import ViewingSlotsView from '../views/ViewingSlotsView.vue'
import ManageViewingsView from '../views/ManageViewingsView.vue'
import HandoverView from '../views/HandoverView.vue'
import ReportRepairView from '../views/ReportRepairView.vue'
import RepairTrackingView from '../views/RepairTrackingView.vue'
import RepairListView from '../views/RepairListView.vue'
import CreateListingView from '../views/CreateListingView.vue'
import ReviewQueueView from '../views/ReviewQueueView.vue'
import VerificationView from '../views/VerificationView.vue'

const student = ['student']
const landlord = ['landlord']
const guarded = (roles) => ({ requiresAuth: true, roles })

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', component: LoginView },
    { path: '/home', component: HomeView, meta: guarded() },
    { path: '/profile', component: ProfileView, meta: guarded() },

    { path: '/listings', component: ListingsView, meta: guarded(student) },
    { path: '/listings/:id', component: ListingDetailView, meta: guarded(student) },
    { path: '/bookings', component: MyBookingsView, meta: guarded(student) },
    { path: '/bookings/new', component: BookingRequestForm, meta: guarded(student) },
    { path: '/viewings', component: ViewingSlotsView, meta: guarded(student) },
    { path: '/handover', component: HandoverView, meta: guarded(student) },
    { path: '/repairs', component: ReportRepairView, meta: guarded(student) },
    { path: '/repairs/:id', component: RepairTrackingView, props: true, meta: guarded(['student', 'landlord']) },

    { path: '/my-rooms', component: CreateListingView, meta: guarded(landlord) },
    { path: '/booking-requests', component: BookingRequestsView, meta: guarded(landlord) },
    { path: '/manage-viewings', component: ManageViewingsView, meta: guarded(landlord) },
    { path: '/repair-list', component: RepairListView, meta: guarded(landlord) },

    { path: '/queue', component: ReviewQueueView, meta: guarded(['moderator']) },
    { path: '/verification', component: VerificationView, meta: guarded(['landlord', 'moderator']) },

    { path: '/:pathMatch(.*)*', component: NotFoundView },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.path === '/login' && auth.user) return '/home'
  if (to.meta.requiresAuth && !auth.user) return '/login'
  if (to.meta.roles && !to.meta.roles.includes(auth.user?.role)) return '/home'
})

export default router