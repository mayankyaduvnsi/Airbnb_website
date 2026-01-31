import { Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from '@/app/layouts/AppLayout'
import HomePage from '@/pages/HomePage'
import SearchResultsPage from '@/pages/SearchResultsPage'
import PropertyDetailsPage from '@/pages/PropertyDetailsPage'
import WishlistPage from '@/pages/WishlistPage'
import UserDashboardPage from '@/pages/UserDashboardPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="search" element={<SearchResultsPage />} />
        <Route path="property/:propertyId" element={<PropertyDetailsPage />} />
        <Route path="wishlist" element={<WishlistPage />} />
        <Route path="dashboard" element={<UserDashboardPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
