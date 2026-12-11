import { Routes, Route, Navigate } from 'react-router-dom'
import { Suspense } from 'react'
import Layout from '@/components/Layout'
import MapPage from '@/pages/MapPage'
import VillagePage from '@/pages/VillagePage'
import ProfileSelectPage from '@/pages/ProfileSelectPage'
import NotFoundPage from '@/pages/NotFoundPage'
import LoadingScreen from '@/components/LoadingScreen'
import { getActiveProfile } from '@/store/playerStore'

function RequireProfile({ children }: { children: React.ReactNode }) {
  const profile = getActiveProfile()
  if (!profile) return <Navigate to="/profiles" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        {/* Public — profile selection */}
        <Route path="/profiles" element={<ProfileSelectPage />} />

        {/* Protected — requires active profile */}
        <Route path="/" element={
          <RequireProfile>
            <Layout />
          </RequireProfile>
        }>
          <Route index element={<MapPage />} />
          <Route path="region/village" element={<VillagePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
