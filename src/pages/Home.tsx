import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'

/* ── SVG Paint Can — proper cylinder shape ── */
function PaintCan({ color, accent, line1, line2, line3 }: {
  color: string; accent: string; line1: string; line2: string; line3: string
}) {
  return (
    <svg viewBox="0 0 80 105" width="100%" height="100%">
      {/* Handle arc */}
      <path d="M22 20 Q40 4 58 20" stroke={accent} strokeWidth="4.5"
            fill="none" strokeLinecap="round"/>
      {/* Can top ellipse */}
      <ellipse cx="40" cy="22" rx="28" ry="9" fill={accent}/>
      {/* Can body */}
      <rect x="12" y="22" width="56" height="68" fill={color}/>
      {/* Can body shading strip */}
      <rect x="12" y="22" width="8" height="68" fill="rgba(0,0,0,0.08)"/>
      <rect x="60" y="22" width="8" height="68" fill="rgba(0,0,0,0.12)"/>
      {/* Can bottom ellipse */}
      <ellipse cx="40" cy="90" rx="28" ry="9" fill={color} style={{filter:'brightness(0.75)'}}/>
      {/* White label */}
      <rect x="18" y="46" width="44" height="34" rx="3" fill="rgba(255,255,255,0.18)"/>
      {/* Label text */}
      <text x="40" y="57" textAnchor="middle" fill="white" fontSize="6.5" fontWeight="bold"
            fontFamily="sans-serif" letterSpacing="0.5">{line1}</text>
      <text x="40" y="66" textAnchor="middle" fill="white" fontSize="6"
            fontFamily="sans-serif" letterSpacing="0.5">{line2}</text>
      <text x="40" y="75" textAnchor="middle" fill="rgba(255,255,255,0.85)" fontSize="5.5"
            fontFamily="sans-serif" letterSpacing="0.5">{line3}</text>
    </svg>
  )
}

const features = [
  { icon:'🛡️', title:'PREMIUM QUALITY',         desc:'Superior performance you can trust.',             to:'/products' },
  { icon:'🎨', title:'RICH & VIBRANT COLORS',   desc:'Beautiful shades for every space and style.',     to:'/color-gallery' },
  { icon:'✅', title:'LONG LASTING PROTECTION', desc:'Durable finish that keeps walls looking new.',    to:'/products' },
  { icon:'🌿', title:'ECO FRIENDLY',            desc:'Low VOC, safe for you and your family.',          to:'/about' },
]

const paints = [
  { color:'#1A3E8A', accent:'#F0A818', line1:'CHROMATEX', line2:'PAINTS', line3:'MATT FINISH',     title:'MATT PAINTS',     desc:'Smooth finish for modern walls.' },
  { color:'#C4920A', accent:'#1A3E8A', line1:'CHROMATEX', line2:'PAINTS', line3:'SILK FINISH',     title:'SILK PAINTS',     desc:'Soft sheen for elegant spaces.' },
  { color:'#1E6B35', accent:'#F0A818', line1:'CHROMATEX', line2:'PAINTS', line3:'EMULSION FINISH', title:'EMULSION PAINTS', desc:'Durable & washable for everyday use.' },
]

const steps = [
  { num:'1', emoji:'🎨', title:'Choose Color',       desc:'Pick your favorite shade from our wide range.' },
  { num:'2', emoji:'🛒', title:'Select Product',      desc:'Choose the right paint for your surface.'      },
  { num:'3', emoji:'🚚', title:'Get it Delivered',    desc:'Fast and reliable delivery to your door.'      },
  { num:'4', emoji:'🏠', title:'Transform your Home', desc:'Enjoy beautiful walls that last long.'         },
]

export default function Home() {
  return (
    <div className="pt-[64px]">

      {/* ══ HERO ══ */}
      <section className="relative min-h-[88vw] max-h-[600px] flex items-center overflow-hidden"
               style={{ background:'linear-gradient(135deg, #0F2860 0%, #1A3E8A 50%, #2550B5 100%)' }}>
        {/* Background room image */}
        <img
          src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?fit=crop&w=1200&q=85"
          alt="Interior"
          className="absolute inset-0 w-full h-full object-cover object-center mix-blend-overlay opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-dark/80 via-blue/50 to-transparent"/>

        <div className="relative z-10 px-5 py-12 max-w-[480px]">
          <h1 className="font-head font-extrabold text-white uppercase leading-[1.05] mb-4"
              style={{ fontSize:'clamp(40px,11vw,72px)' }}>
            COLOR YOUR<br/>WORLD
          </h1>
          <div className="w-16 h-[3px] bg-gold rounded-full mb-5"/>
          <p className="text-white/85 font-head text-[15px] sm:text-[17px] leading-[1.65] mb-8">
            Premium quality paints for<br/>beautiful long lasting walls.
          </p>
          <div className="flex flex-col gap-3 w-full max-w-[320px]">
            <Link to="/products"
              className="flex items-center justify-center gap-2 bg-gold text-navy font-head font-extrabold
                         rounded-lg py-4 text-[14px] uppercase tracking-wider no-underline
                         hover:bg-gold-dark transition-colors shadow-lg">
              EXPLORE PRODUCTS
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link to="/color-gallery"
              className="flex items-center justify-center gap-2 bg-transparent text-white font-head font-bold
                         rounded-lg py-4 text-[14px] uppercase tracking-wider no-underline border-2 border-white/60
                         hover:bg-white/10 transition-colors">
              VIEW COLORS
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ══ FEATURES LIST ══ */}
      <section className="bg-white">
        {features.map((f, i) => (
          <Link key={f.title} to={f.to}
            className={`flex items-center gap-4 px-5 py-4 no-underline group
              ${i < features.length - 1 ? 'border-b border-gray-line' : ''}`}>
            {/* Icon circle */}
            <div className="w-11 h-11 rounded-full bg-blue flex items-center justify-center flex-shrink-0
                            group-hover:bg-blue-dark transition-colors text-xl">
              {f.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-head font-bold text-navy text-[13px] tracking-wide">{f.title}</div>
              <div className="text-gray-text text-[12px] mt-0.5 leading-snug">{f.desc}</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-gray-300 flex-shrink-0 group-hover:text-blue transition-colors">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        ))}
      </section>

      {/* ══ OUR PRODUCTS ══ */}
      <ScrollReveal variant="fade-up">
        <section className="bg-white pt-12 pb-8">
          <div className="text-center mb-8 px-4">
            <div className="text-blue font-head font-semibold text-xs tracking-[3px] uppercase mb-1">OUR PRODUCTS</div>
            <h2 className="font-head font-bold text-navy text-[26px] sm:text-[30px]">Paints for Every Need</h2>
            <div className="w-10 h-[3px] bg-gold rounded-full mx-auto mt-3"/>
          </div>

          {/* Paint cans — 3 columns with SVG cans */}
          <div className="grid grid-cols-3 gap-3 px-4 mb-6 max-w-[480px] mx-auto">
            {paints.map((p) => (
              <div key={p.title} className="flex flex-col items-center">
                {/* SVG Can */}
                <div className="w-full aspect-[4/5] max-w-[100px] mx-auto mb-3">
                  <PaintCan color={p.color} accent={p.accent}
                    line1={p.line1} line2={p.line2} line3={p.line3}/>
                </div>
                <div className="text-center">
                  <div className="font-head font-extrabold text-navy text-[11px] sm:text-[13px] mb-1 leading-tight">{p.title}</div>
                  <div className="text-gray-text text-[10px] sm:text-[12px] leading-snug mb-2">{p.desc}</div>
                  <Link to="/products"
                    className="inline-flex items-center gap-1 text-blue font-head font-bold text-[10px] sm:text-[12px] no-underline hover:text-blue-dark transition-colors uppercase tracking-wide">
                    VIEW PRODUCTS
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* View all button */}
          <div className="px-4">
            <Link to="/products"
              className="flex items-center justify-center bg-blue text-white font-head font-bold
                         rounded-xl py-4 text-[14px] uppercase tracking-wider no-underline
                         hover:bg-blue-dark transition-colors w-full max-w-[480px] mx-auto">
              VIEW ALL PRODUCTS
            </Link>
          </div>
        </section>
      </ScrollReveal>

      {/* ══ FIND THE PERFECT COLOR ══ */}
      <ScrollReveal variant="fade-up">
        <section className="px-4 pb-4">
          <div className="rounded-2xl bg-blue-pale border border-blue/15 p-5 flex items-center gap-4">
            <div className="flex-1">
              <div className="text-blue font-head font-semibold text-[10px] tracking-[2px] uppercase mb-1.5">
                EXPLORE ENDLESS POSSIBILITIES
              </div>
              <h3 className="font-head font-bold text-navy text-[20px] leading-tight mb-2">
                Find the Perfect Color
              </h3>
              <p className="text-gray-text text-[13px] mb-4 leading-relaxed">
                Discover thousands of shade to bring your vision to life.
              </p>
              <Link to="/color-gallery"
                className="inline-flex items-center gap-2 bg-transparent text-blue font-head font-bold
                           rounded-lg border-2 border-blue py-2.5 px-5 text-[13px] uppercase
                           no-underline hover:bg-blue hover:text-white transition-colors">
                BROWSE COLOR GALLERY
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
            {/* Colour swatches decoration */}
            <div className="flex-shrink-0 hidden xs:flex flex-col gap-1">
              {['#E63946','#F4A261','#2A9D8F','#264653','#A8DADC','#457B9D'].map((c,i) => (
                <div key={i} className="w-5 h-5 rounded-full shadow-sm" style={{ background:c }}/>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ══ ABOUT CHROMATEX ══ */}
      <ScrollReveal variant="fade-up">
        <section className="px-4 pb-4">
          <div className="rounded-2xl overflow-hidden border border-gray-line shadow-card">
            {/* Image */}
            <div className="h-36 relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1486325212027-8081e485255e?fit=crop&w=800&q=80"
                alt="Chromatex HQ" className="w-full h-full object-cover"/>
              <div className="absolute inset-0 bg-blue/40"/>
              <div className="absolute bottom-3 left-4">
                <span className="text-white font-head font-semibold text-[10px] tracking-[2px] uppercase bg-blue/60 px-2 py-1 rounded">
                  ABOUT CHROMATEX PAINTS
                </span>
              </div>
            </div>
            {/* Text */}
            <div className="p-5 bg-white">
              <h3 className="font-head font-bold text-navy text-[20px] mb-2">We Bring Colors to life</h3>
              <p className="text-gray-text text-[13px] leading-[1.75] mb-4">
                With a passion for innovation and quality, Chromatex paints been transforming
                spaces and enriching lives for over 10 years. We combine advanced technology
                with world-class materials to deliver paints that are vibrant, durable and safe.
              </p>
              <Link to="/about"
                className="inline-flex items-center gap-2 bg-transparent text-blue font-head font-bold
                           rounded-lg border-2 border-blue py-2.5 px-5 text-[13px] uppercase
                           no-underline hover:bg-blue hover:text-white transition-colors">
                KNOW MORE ABOUT US
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ══ HOW IT WORKS ══ */}
      <ScrollReveal variant="fade-up">
        <section className="bg-off-white py-10 px-4">
          <div className="grid grid-cols-2 gap-5 max-w-[420px] mx-auto">
            {steps.map((s) => (
              <div key={s.num} className="flex flex-col items-center text-center">
                {/* Number + icon */}
                <div className="relative mb-3">
                  <div className="w-[60px] h-[60px] rounded-full border-2 border-blue/20 bg-white
                                  shadow-sm flex items-center justify-center text-3xl">
                    {s.emoji}
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-blue
                                  flex items-center justify-center">
                    <span className="text-white font-head font-bold text-[10px]">{s.num}</span>
                  </div>
                </div>
                <div className="font-head font-bold text-navy text-[13px] mb-1 leading-snug">{s.title}</div>
                <div className="text-gray-text text-[11px] leading-[1.55]">{s.desc}</div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ══ FIND A STORE BANNER ══ */}
      <section className="px-4 pb-6">
        <div className="bg-blue rounded-2xl p-5 shadow-lg">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/>
              </svg>
            </div>
            <div>
              <div className="font-head font-bold text-white text-[18px] leading-tight">
                Find Chromatex<br/>Near you
              </div>
              <div className="text-white/65 text-[12px] mt-1 leading-relaxed">
                Locate our stores and color experts near you.
              </div>
            </div>
          </div>
          <Link to="/contact"
            className="flex items-center justify-center gap-2 bg-gold text-navy font-head font-bold
                       rounded-xl py-3.5 text-[14px] uppercase tracking-wider no-underline
                       hover:bg-gold-dark transition-colors">
            FIND A STORE
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </section>

    </div>
  )
}
