import { Routes, Route } from 'react-router-dom'
import { Suspense } from 'react'
import Layout from '@/components/Layout'
import MapPage from '@/pages/MapPage'
import VillagePage from '@/pages/VillagePage'
import NotFoundPage from '@/pages/NotFoundPage'
import LoadingScreen from '@/components/LoadingScreen'

export default function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<MapPage />} />
          <Route path="region/village" element={<VillagePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
