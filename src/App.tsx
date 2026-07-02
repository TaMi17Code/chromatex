import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar   from './components/layout/Navbar'
import Footer   from './components/layout/Footer'
import Home     from './pages/Home'
import About    from './pages/About'
import Products from './pages/Products'
import Colors   from './pages/Colors'
import Contact  from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"              element={<Home />}     />
          <Route path="/about"         element={<About />}    />
          <Route path="/products"      element={<Products />} />
          <Route path="/color-gallery" element={<Colors />}   />
          <Route path="/contact"       element={<Contact />}  />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
