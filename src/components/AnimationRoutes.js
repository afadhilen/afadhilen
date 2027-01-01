import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Landing from './Landing'
import Profile from './Profile'
import Education from './Education'
import Portfolio from './Portfolio'
import NotFound from './NotFound'

function AnimationRoutes() {
  const location = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/education" element={<Education />} />
          <Route path="/porto" element={<Portfolio />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </MotionConfig>
  )
}

export default AnimationRoutes
