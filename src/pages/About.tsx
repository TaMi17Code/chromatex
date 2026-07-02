import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'
import { images } from '../images'

const ArrowIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>

const stats = [
  { icon:'🛡️', title:'10+',      sub:'Years of\nExcellence'             },
  { icon:'🏭', title:'Advanced', sub:'Manufacturing\nTechnology'        },
  { icon:'⭐', title:'Premium',  sub:'Raw\nMaterials'                   },
  { icon:'👥', title:'Millions', sub:'of Satisfied\nCustomers'          },
]

const values = [
  { icon:'🎨', title:'Wide Range',        desc:'Thousands of shades to match every style and preference.'          },
  { icon:'🛡️', title:'Long Lasting',      desc:'Colors that stay vibrant and beautiful for years to come.'         },
  { icon:'🌿', title:'Safe & Eco Friendly',desc:'Low VOC, safe for you, your family and the environment.'          },
  { icon:'🏆', title:'Premium Quality',   desc:'Advanced technology for superior coverage and finish.'             },
]

export default function About() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative bg-blue pt-[68px] overflow-hidden min-h-[280px] flex items-center">
        <img src={images.paintCan} alt="Paint products" className="absolute right-0 bottom-0 h-full w-1/2 object-cover object-left opacity-80"/>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-dark/95 via-blue/80 to-transparent"/>
        <div className="wrap relative z-10 py-10 lg:py-14">
          {/* Breadcrumb */}
          <div className="breadcrumb mb-4">Home &gt; About Us</div>
          <h1 className="font-head font-extrabold text-white text-[clamp(28px,4.5vw,52px)] leading-[1.1] mb-2">
            About Chromatex Paints.
          </h1>
          <p className="font-head font-bold text-gold text-[clamp(16px,2.5vw,26px)] leading-[1.3] mb-1">
            Bring color, quality
          </p>
          <p className="font-head font-bold text-gold text-[clamp(16px,2.5vw,26px)] leading-[1.3] mb-1">
            and life to every space.
          </p>
          <div className="w-12 h-1 bg-gold rounded-full my-4"/>
          <p className="text-white/75 text-[14px] leading-[1.75] max-w-[420px] mb-6">
            For over 10 years, Chromatex paints has been a trusted name in the world of paints and coatings,
            we combine advanced technology, premium raw materials and a passion for perfection to deliver
            beautiful, long-lasting finishes.
          </p>
          <Link to="/products" className="btn btn-gold rounded-md px-6 py-3 text-[13px] font-bold uppercase tracking-wide">
            OUR JOURNEY <ArrowIcon/>
          </Link>
        </div>
      </section>

      {/* ── OUR STORY ── */}
      <ScrollReveal variant="fade-up">
        <section className="bg-white py-12 px-5">
          <div className="flex flex-col lg:flex-row gap-8 items-start max-w-[1000px] mx-auto">
            <div className="w-full lg:w-[40%] rounded-xl overflow-hidden h-[220px] lg:h-[280px] flex-shrink-0 shadow-card">
              <img src={images.building} alt="Chromatex Paints headquarters" className="w-full h-full object-cover"/>
            </div>
            <div className="flex-1">
              <div className="section-tag">OUR STORY</div>
              <h2 className="font-head font-extrabold text-navy text-[clamp(22px,3vw,34px)] leading-[1.2] mt-2 mb-1">
                Built on Trust.<br/>Driven by Innovation.
              </h2>
              <div className="w-10 h-1 bg-blue rounded-full mb-2"/>
              <div className="w-8 h-0.5 bg-gray-line rounded-full mb-5"/>
              <p className="text-gray-text text-[14px] leading-[1.75] mb-4">
                What started as a small vision to bring superior quality paints to nigerian homes has grown into
                a national brand that millions trust today.
              </p>
              <p className="text-gray-text text-[14px] leading-[1.75]">
                We continously innovate to create products that not only enhance the beauty of spaces but also
                protect them for years to come.
              </p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── STATS BAR ── */}
      <ScrollReveal variant="fade-in">
        <section className="bg-blue mx-4 lg:mx-auto lg:max-w-none rounded-xl py-6 px-4 mb-2">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-[900px] mx-auto divide-x-0 lg:divide-x divide-white/20">
            {stats.map((s, i) => (
              <div key={s.title} className={`flex items-center gap-3 px-4 ${i > 0 ? 'lg:border-l lg:border-white/20' : ''}`}>
                <span className="text-2xl flex-shrink-0">{s.icon}</span>
                <div>
                  <div className="font-head font-bold text-white text-[15px] leading-none">{s.title}</div>
                  <div className="text-white/65 text-[11px] mt-1 leading-snug whitespace-pre-line">{s.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ── OUR VALUES ── */}
      <ScrollReveal variant="fade-up">
        <section className="bg-white py-10 px-5">
          <div className="max-w-[900px] mx-auto">
            <div className="section-tag">OUR VALUES</div>
            <h2 className="font-head font-bold text-navy text-[clamp(20px,3vw,32px)] mt-1 mb-1">
              Why Choose<br/>Chromatex Paints?
            </h2>
            <div className="w-10 h-1 bg-blue rounded-full mb-2"/>
            <div className="w-8 h-0.5 bg-gray-line rounded-full mb-5"/>
            <p className="text-gray-text text-[14px] leading-[1.75] max-w-[360px]">
              We are committed to delivering exceptional products and experience that stand the test of time.
            </p>
          </div>

          {/* Values grid desktop */}
          <div className="hidden lg:grid grid-cols-4 gap-6 mt-10 max-w-[900px] mx-auto">
            {values.map((v) => (
              <div key={v.title} className="text-center">
                <div className="icon-circle mx-auto mb-3">{
                  v.title === 'Wide Range' ? <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8z"/></svg>
                  : v.title === 'Long Lasting' ? <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
                  : v.title === 'Safe & Eco Friendly' ? <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 2-5 8z"/></svg>
                  : <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                }</div>
                <div className="font-head font-bold text-navy text-[13px] mb-1">{v.title}</div>
                <div className="text-gray-text text-[12px] leading-[1.6]">{v.desc}</div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ── OUR COMMITMENT ── */}
      <ScrollReveal variant="fade-up">
        <section className="mx-4 mb-4 rounded-xl bg-off-white border border-gray-line p-6">
          <div className="flex items-start gap-4">
            <div className="icon-circle flex-shrink-0">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 2-5 8z"/>
              </svg>
            </div>
            <div>
              <div className="section-tag text-[11px]">OUR COMMITMENT</div>
              <h3 className="font-head font-bold text-navy text-[20px] mt-1 mb-1">A Better Tomorrow,<br/>Together.</h3>
              <div className="w-10 h-1 bg-gold rounded-full mb-3"/>
              <p className="text-gray-text text-[13px] leading-[1.75]">
                We are committed to sustainable practices that minimize our impact on the environment and
                contribute to a better tomorrow.
              </p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── COLOR CTA ── */}
      <ScrollReveal variant="fade-up">
        <section className="mx-4 mb-6 rounded-xl bg-off-white border border-gray-line p-6 flex items-center justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-head font-bold text-navy text-[17px] mb-2">Let's add more color to your life.</h3>
            <p className="text-gray-text text-[13px] mb-4">Explore our premium range of paints and transform your spaces today.</p>
            <Link to="/products" className="btn btn-blue rounded-md px-5 py-2.5 text-[13px] font-bold uppercase">
              EXPLORE PRODUCTS <ArrowIcon/>
            </Link>
          </div>
          <div className="flex-shrink-0 hidden sm:flex gap-1">
            {['#1A3E8A','#F0A818','#2D7A3A','#C0392B'].map((c,i) => (
              <div key={i} className="w-6 h-14 rounded-full" style={{ background:c, transform:`rotate(${(i-1.5)*8}deg)`, marginTop:i===1||i===2?'8px':'0' }}/>
            ))}
          </div>
        </section>
      </ScrollReveal>
    </>
  )
}
