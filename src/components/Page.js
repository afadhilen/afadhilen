import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

// Shared page shell: enter/exit transition and scroll position.
function Page({ className = '', children }) {
  const { hash } = useLocation()

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hash])

  return (
    <motion.main
      className={`w-full max-w-6xl mx-auto px-4 sm:px-6 py-10 flex-1 ${className}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}>
      {children}
    </motion.main>
  )
}

export default Page
