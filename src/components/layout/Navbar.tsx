import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navLinks = [
  { label:'HOME',          to:'/'              },
  { label:'ABOUT US',      to:'/about'         },
  { label:'PRODUCTS',      to:'/products'      },
  { label:'COLOR GALLERY', to:'/color-gallery' },
  { label:'CONTACT US',    to:'/contact'       },
]

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const close = () => setOpen(false)

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300
        ${scrolled ? 'shadow-[0_2px_16px_rgba(0,0,0,0.10)]' : 'shadow-sm'}`}>
        <div className="flex items-center justify-between px-4 lg:px-8 h-[64px] max-w-[1200px] mx-auto gap-2">

          {/* Logo */}
          <Link to="/" className="flex flex-col no-underline leading-none flex-shrink-0 min-w-0">
            <span className="font-head font-extrabold text-blue text-[16px] sm:text-[20px] tracking-[1.5px] sm:tracking-[2px] leading-none whitespace-nowrap">CHROMATEX</span>
            <span className="font-head font-medium text-blue/70 text-[8px] sm:text-[11px] tracking-[3px] sm:tracking-[4px] whitespace-nowrap">PAINTS</span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-0 list-none flex-1 justify-center">
            {navLinks.map((l) => (
              <li key={l.label}>
                <NavLink to={l.to}
                  className={({ isActive }) =>
                    `px-3.5 py-2 font-head text-[12px] font-semibold tracking-wider no-underline transition-colors
                     ${isActive ? 'text-blue border-b-2 border-blue' : 'text-gray-700 hover:text-blue'}`}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right: CTA + hamburger */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <Link to="/contact"
              className="inline-flex items-center gap-1 bg-gold text-navy font-head font-bold
                         rounded-md border-2 border-gold hover:bg-gold-dark hover:border-gold-dark
                         transition-colors no-underline uppercase tracking-wide
                         px-2 py-1.5 text-[10px] sm:px-4 sm:py-2.5 sm:text-[13px] sm:gap-1.5">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0 sm:w-[14px] sm:h-[14px]">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/>
              </svg>
              <span className="sm:inline">FIND A STORE</span>
            </Link>

            <button onClick={() => setOpen(!open)} aria-label="Toggle menu"
              className="lg:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-1">
              {[0,1,2].map((i) => (
                <span key={i} className={`block w-5 h-0.5 bg-navy rounded transition-all duration-300
                  ${i===0&&open?'translate-y-[7px] rotate-45':''}
                  ${i===1&&open?'opacity-0':''}
                  ${i===2&&open?'-translate-y-[7px] -rotate-45':''}`}/>
              ))}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`lg:hidden fixed inset-0 z-[1000] bg-white flex flex-col items-center justify-center gap-7
        transition-opacity duration-300 ${open?'opacity-100 pointer-events-auto':'opacity-0 pointer-events-none'}`}>
        <button onClick={close} aria-label="Close"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-blue-pale border-none cursor-pointer
                     flex items-center justify-center hover:bg-blue/10 transition-colors">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 2l12 12M14 2L2 14" stroke="#1A3E8A" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <Link to="/" onClick={close} className="flex flex-col items-center no-underline mb-2">
          <span className="font-head font-extrabold text-blue text-[26px] tracking-[2px]">CHROMATEX</span>
          <span className="font-head font-medium text-blue/60 text-[12px] tracking-[5px]">PAINTS</span>
        </Link>
        {navLinks.map((l) => (
          <NavLink key={l.label} to={l.to} onClick={close}
            className={({ isActive }) =>
              `font-head text-xl font-bold tracking-wider no-underline transition-colors py-1
               ${isActive ? 'text-blue' : 'text-navy/80 hover:text-blue'}`}>
            {l.label}
          </NavLink>
        ))}
        <Link to="/contact" onClick={close}
          className="mt-3 inline-flex items-center gap-2 bg-gold text-navy font-head font-bold
                     rounded-xl border-2 border-gold px-8 py-3.5 text-[14px] uppercase tracking-wider no-underline">
          FIND A STORE
        </Link>
      </div>
    </>
  )
}
