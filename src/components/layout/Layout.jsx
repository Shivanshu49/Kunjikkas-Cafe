import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import Grain from '../ui/Grain.jsx'

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-cream-100">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <Grain />
    </div>
  )
}
