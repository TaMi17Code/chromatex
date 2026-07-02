import { Link } from 'react-router-dom'

const socials = [
  { label:'Facebook',  path:'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
  { label:'Instagram', path:'M16 2H8a6 6 0 00-6 6v8a6 6 0 006 6h8a6 6 0 006-6V8a6 6 0 00-6-6zM12 17a5 5 0 110-10 5 5 0 010 10zm5-10a1 1 0 110-2 1 1 0 010 2z' },
  { label:'YouTube',   path:'M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z' },
]

export default function Footer() {
  return (
    <footer className="bg-navy py-10 px-4">
      <div className="max-w-[1200px] mx-auto">

        {/* Mobile: stacked center | Desktop: row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">

          {/* Logo block */}
          <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
            <Link to="/" className="no-underline flex flex-col items-center md:items-start">
              <span className="font-head font-extrabold text-white text-[20px] sm:text-[22px] tracking-[2px] leading-none">
                CHROMATEX
              </span>
              <span className="font-head font-medium text-white/50 text-[10px] tracking-[5px] mt-0.5">
                PAINTS
              </span>
            </Link>
          </div>

          {/* Divider (desktop only) */}
          <div className="hidden md:block w-px h-12 bg-white/20 flex-shrink-0"/>

          {/* Tagline */}
          <p className="text-white/55 text-[13px] font-head leading-[1.65] text-center md:text-left max-w-[260px]">
            Chromatex Paints - Bringing color, quality and life to every space.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {socials.map((s) => (
              <a key={s.label} href="#" aria-label={s.label}
                className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center
                           text-white/55 no-underline hover:border-white hover:text-white transition-all duration-200">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d={s.path}/>
                </svg>
              </a>
            ))}
          </div>

        </div>

        {/* Bottom links */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-4">
          {[
            { label:'Home',          to:'/'              },
            { label:'About Us',      to:'/about'         },
            { label:'Products',      to:'/products'      },
            { label:'Color Gallery', to:'/color-gallery' },
            { label:'Contact Us',    to:'/contact'       },
          ].map((l) => (
            <Link key={l.label} to={l.to}
              className="text-white/40 text-[12px] font-head no-underline hover:text-white/70 transition-colors">
              {l.label}
            </Link>
          ))}
        </div>

        <p className="text-white/25 text-[11px] text-center mt-5 font-head">
          © 2025 Chromatex Paints. All rights reserved.
        </p>

      </div>
    </footer>
  )
}
