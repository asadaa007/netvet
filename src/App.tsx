import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { detectLocale, legacyPathRedirects, localizedPath } from '@/i18n/routes'
import { useI18n } from '@/i18n/useI18n'

import Home from '@/pages/Home'

const Services = lazy(() => import('@/pages/Services'))
const Locations = lazy(() => import('@/pages/Locations'))
const About = lazy(() => import('@/pages/About'))
const Team = lazy(() => import('@/pages/Team'))
const Appointment = lazy(() => import('@/pages/Appointment'))
const Contact = lazy(() => import('@/pages/Contact'))
const DoctorProfile = lazy(() => import('@/pages/DoctorProfile'))
const ServiceDetail = lazy(() => import('@/pages/ServiceDetail'))
const Equipment = lazy(() => import('@/pages/Equipment'))
const News = lazy(() => import('@/pages/News'))
const Article = lazy(() => import('@/pages/Article'))
const EquipmentDetail = lazy(() => import('@/pages/EquipmentDetail'))
const Facilities = lazy(() => import('@/pages/Facilities'))
const FacilityDetail = lazy(() => import('@/pages/FacilityDetail'))
const Pricing = lazy(() => import('@/pages/Pricing'))
const Gallery = lazy(() => import('@/pages/Gallery'))
const NotFound = lazy(() => import('@/pages/NotFound'))

function PageFallback() {
  const { t } = useI18n()
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center"
      role="status"
      aria-label={t('common.loadingPage')}
    >
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-parchment-200 border-t-heritage-700" />
    </div>
  )
}

function withSuspense(element: React.ReactNode) {
  return <Suspense fallback={<PageFallback />}>{element}</Suspense>
}

function LegacyRedirect({ from }: { from: string }) {
  const location = useLocation()
  const locale = detectLocale(location.pathname)
  const target = legacyPathRedirects[from]
  if (!target) return <Navigate to={localizedPath('home', locale)} replace />
  return <Navigate to={target[locale]} replace />
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Hungarian (default) */}
        <Route index element={<Home />} />
        <Route path="szolgaltatasok" element={withSuspense(<Services />)} />
        <Route path="szolgaltatasok/:slug" element={withSuspense(<ServiceDetail />)} />
        <Route path="berendezesek" element={withSuspense(<Equipment />)} />
        <Route path="berendezesek/:slug" element={withSuspense(<EquipmentDetail />)} />
        <Route path="felszereltseg" element={withSuspense(<Facilities />)} />
        <Route path="felszereltseg/:slug" element={withSuspense(<FacilityDetail />)} />
        <Route path="arak" element={withSuspense(<Pricing />)} />
        <Route path="galeria" element={withSuspense(<Gallery />)} />
        <Route path="rendeloink" element={withSuspense(<Locations />)} />
        <Route path="hirek" element={withSuspense(<News />)} />
        <Route path="hirek/:slug" element={withSuspense(<Article />)} />
        <Route path="rolunk" element={withSuspense(<About />)} />
        <Route path="csapat" element={withSuspense(<Team />)} />
        <Route path="orvosok/:slug" element={withSuspense(<DoctorProfile />)} />
        <Route path="idopont" element={withSuspense(<Appointment />)} />
        <Route path="kapcsolat" element={withSuspense(<Contact />)} />

        {/* English */}
        <Route path="en">
          <Route index element={<Home />} />
          <Route path="services" element={withSuspense(<Services />)} />
          <Route path="services/:slug" element={withSuspense(<ServiceDetail />)} />
          <Route path="equipment" element={withSuspense(<Equipment />)} />
          <Route path="equipment/:slug" element={withSuspense(<EquipmentDetail />)} />
          <Route path="facilities" element={withSuspense(<Facilities />)} />
          <Route path="facilities/:slug" element={withSuspense(<FacilityDetail />)} />
          <Route path="pricing" element={withSuspense(<Pricing />)} />
          <Route path="gallery" element={withSuspense(<Gallery />)} />
          <Route path="locations" element={withSuspense(<Locations />)} />
          <Route path="news" element={withSuspense(<News />)} />
          <Route path="news/:slug" element={withSuspense(<Article />)} />
          <Route path="about" element={withSuspense(<About />)} />
          <Route path="team" element={withSuspense(<Team />)} />
          <Route path="doctors/:slug" element={withSuspense(<DoctorProfile />)} />
          <Route path="appointment" element={withSuspense(<Appointment />)} />
          <Route path="contact" element={withSuspense(<Contact />)} />
        </Route>

        {/* Legacy English slugs → localized equivalents */}
        <Route path="services" element={<LegacyRedirect from="/services" />} />
        <Route path="about" element={<LegacyRedirect from="/about" />} />
        <Route path="team" element={<LegacyRedirect from="/team" />} />
        <Route path="appointment" element={<LegacyRedirect from="/appointment" />} />
        <Route path="contact" element={<LegacyRedirect from="/contact" />} />
        <Route path="locations" element={<LegacyRedirect from="/locations" />} />
        <Route path="equipment" element={<LegacyRedirect from="/equipment" />} />
        <Route path="facilities" element={<LegacyRedirect from="/facilities" />} />
        <Route path="pricing" element={<LegacyRedirect from="/pricing" />} />
        <Route path="gallery" element={<LegacyRedirect from="/gallery" />} />
        <Route path="news" element={<LegacyRedirect from="/news" />} />

        <Route path="*" element={withSuspense(<NotFound />)} />
      </Route>
    </Routes>
  )
}
