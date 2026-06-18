import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { pageTransition } from '../../lib/motion.js'
import { seoDefaults } from '../../data/site.js'

function setMeta(attr, key, value) {
  if (!value) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

/* Wraps each route: sets the document title + meta, and applies the
   shared enter/exit transition used by AnimatePresence in App. */
export default function Page({ title, description, children, className = '' }) {
  useEffect(() => {
    document.title = title
      ? `${title} · ${seoDefaults.siteName} — The Taste of Malabar`
      : `${seoDefaults.siteName} — The Taste of Malabar`
    if (description) {
      setMeta('name', 'description', description)
      setMeta('property', 'og:description', description)
      setMeta('name', 'twitter:description', description)
    }
    setMeta('property', 'og:title', document.title)
    setMeta('name', 'twitter:title', document.title)
  }, [title, description])

  return (
    <motion.div
      initial={pageTransition.initial}
      animate={pageTransition.animate}
      exit={pageTransition.exit}
      className={className}
    >
      {children}
    </motion.div>
  )
}
