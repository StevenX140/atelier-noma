import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { Suspense, lazy } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router'
import { PageFrame } from './components/layout/PageFrame'
import { PageTransition } from './components/layout/PageTransition'
import { SkipLink } from './components/layout/SkipLink'
import { Header } from './components/navigation/Header'
import HomePage from './pages/HomePage'

// Home is the most likely entry point, so it ships with the app. Other pages load on demand.
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ProjectPage = lazy(() => import('./pages/ProjectPage'))
const StudioPage = lazy(() => import('./pages/StudioPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const CreditsPage = lazy(() => import('./pages/CreditsPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  const location = useLocation()
  const navigationType = useNavigationType()

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <SkipLink />
        <Header />
        {/* "wait" lets the old page be covered before the new one is mounted. */}
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Suspense fallback={<div className="min-h-svh" />}>
              <Routes location={location}>
                <Route element={<PageFrame navigationType={navigationType} />}>
                  <Route index element={<HomePage />} />
                  <Route path="projects" element={<ProjectsPage />} />
                  <Route path="projects/:slug" element={<ProjectPage />} />
                  <Route path="studio" element={<StudioPage />} />
                  <Route path="services" element={<ServicesPage />} />
                  <Route path="contact" element={<ContactPage />} />
                  <Route path="credits" element={<CreditsPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </Suspense>
          </PageTransition>
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  )
}
