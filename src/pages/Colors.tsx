import { useState } from 'react'
import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'

/* ── All colour swatches ── */
const colorRows: string[][] = [
  ['#FFE066','#FFD700','#FFC200','#FFB800','#FFAD00','#FFA500','#FF9500','#FF8C00','#FF7F00','#E8700A'],
  ['#90EE90','#4CD44C','#32CD32','#228B22','#1A8C1A','#006400','#00A000','#2E8B57','#3CB371','#66CD66'],
  ['#B0E2FF','#87CEEB','#6BB8E8','#4DA6E0','#2194D8','#0D82D0','#0066CC','#0052A3','#00408A','#003070'],
  ['#E8D5F5','#CC99F0','#B266EB','#9933E6','#8000E0','#7B00D4','#6600CC','#5500AA','#440088','#330066'],
  ['#FFB3B3','#FF8080','#FF6666','#FF4D4D','#FF3333','#E60000','#CC0000','#B30000','#FF6633','#FF8C00'],
  ['#FFCCAA','#FF9966','#FF8040','#FF6600','#FF5500','#E64D00','#CC4400','#B33B00','#993300','#7A2A00'],
  ['#C8A882','#B89060','#A87840','#986030','#884820','#784010','#683000','#582800','#482000','#381800'],
  ['#D0D0D0','#B8B8B8','#A0A0A0','#888888','#707070','#585858','#404040','#282828','#181818','#101010'],
  ['#F0F0F0','#E0E0E0','#D0D0D0','#C0C0C0','#B0B0B0','#A0A0A0','#909090','#808080','#606060','#303030'],
]

type FilterKey = 'All'|'Greens'|'Yellows'|'Blues'|'Pinks'|'Browns'|'Reds'|'Whites'

const filterMap: Record<FilterKey, number[]> = {
  All:[0,1,2,3,4,5,6,7,8], Greens:[1], Yellows:[0], Blues:[2], Pinks:[3], Browns:[6], Reds:[4,5], Whites:[7,8],
}

const features = [
  { icon:'🎨', title:'Wide Range',        desc:'Thousands of shades to match every style and preference.'  },
  { icon:'🛡️', title:'Long Lasting',      desc:'Colors that stay vibrant and beautiful for years to come.' },
  { icon:'🌿', title:'Safe & Eco Friendly',desc:'Low VOC, safe for you, your family and the environment.'  },
  { icon:'🏆', title:'Premium Quality',   desc:'Advanced technology for superior coverage and finish.'      },
]

export default function Colors() {
  const [activeFilter,  setActiveFilter]  = useState<FilterKey>('All')
  const [searchQuery,   setSearchQuery]   = useState('')
  const [shadeFamily] = useState<string[]>(['All shades'])
  const [lightness,     setLightness]     = useState(50)
  const [finish,        setFinish]        = useState<'Matt'|'Gloss'|'Silk'>('Matt')
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [showCount,     setShowCount]     = useState(9)

  void showCount
  const visibleRows = colorRows.filter((_, i) => filterMap[activeFilter].includes(i))

  const ShadeCheck = ({ label }: { label:string }) => {
    const checked = shadeFamily.includes(label)
    return (
      <label className="flex items-center gap-2 text-[13px] text-gray-700 cursor-pointer hover:text-blue transition-colors">
        <span className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center flex-shrink-0 transition-colors
          ${checked ? 'bg-blue border-blue' : 'border-gray-line'}`}>
          {checked && <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
        </span>
        {label}
      </label>
    )
  }

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative bg-blue pt-[68px] overflow-hidden min-h-[220px] flex items-center">
        <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?fit=crop&w=1200&q=80"
             alt="Colorful interior" className="absolute inset-0 w-full h-full object-cover opacity-60"/>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-dark/90 via-blue/70 to-blue/30"/>
        {/* Stars */}
        {[[15,20],[60,40],[75,15],[85,60]].map(([l,t],i) => (
          <span key={i} className="absolute text-white/40 text-xl" style={{left:`${l}%`,top:`${t}%`}}>✦</span>
        ))}
        <div className="wrap relative z-10 py-10">
          <div className="max-w-[500px]">
            <p className="font-head font-semibold text-gold text-[16px] italic mb-1">Explore a World of</p>
            <h1 className="font-head italic text-white text-[clamp(32px,5vw,58px)] leading-[1.1]"
                style={{ fontFamily:'Georgia, serif', fontStyle:'italic', fontWeight:700 }}>
              Beautiful colors.
            </h1>
            <div className="w-14 h-1 bg-gold rounded-full mt-3 mb-4"/>
            <p className="text-white/80 text-[14px] leading-[1.7]">
              Thousands of stunning shades to match your style, mood and imagination.
            </p>
          </div>
        </div>
      </section>

      {/* ── SEARCH BAR ── */}
      <section className="relative z-10 -mt-1 bg-white mx-3 md:mx-6 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.12)] p-5 lg:p-6">
        <div className="flex items-start gap-4 lg:items-center flex-col lg:flex-row">
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="icon-circle"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="white" strokeWidth="2"/><path d="M21 21l-4.35-4.35" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg></div>
            <div>
              <div className="font-head font-bold text-navy text-[16px]">Find your Perfect color</div>
              <div className="text-gray-text text-[12px]">Search by name, code or inspiration.</div>
            </div>
          </div>
          <div className="flex gap-3 w-full lg:flex-1">
            <div className="relative flex-1">
              <input type="text" placeholder="Search color or code name..."
                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border border-gray-line rounded-lg pl-4 pr-10 py-3 text-[13px] outline-none focus:border-blue transition-colors"/>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" width="17" height="17" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <button className="btn btn-blue rounded-lg px-5 py-3 text-[13px] font-bold uppercase flex-shrink-0">
              🎨 VISUALIZER
            </button>
          </div>
        </div>
      </section>

      {/* ── FILTER TABS ── */}
      <section className="bg-white pt-6 pb-2 px-4">
        <div className="flex flex-wrap gap-2 justify-center">
          {(['All','Greens','Yellows','Blues','Pinks','Browns','Reds','Whites'] as FilterKey[]).map((f) => (
            <button key={f} onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full border-2 font-head font-semibold text-[13px] cursor-pointer transition-all
                ${activeFilter===f ? 'bg-blue text-white border-blue' : 'bg-white text-navy border-gray-line hover:border-blue hover:text-blue'}`}>
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="bg-white py-6 px-4">
        <div className="flex gap-6 max-w-[1100px] mx-auto">

          {/* ── SIDEBAR ── */}
          <aside className="hidden lg:block w-44 flex-shrink-0">
            <div className="bg-white rounded-xl border border-gray-line p-5 sticky top-24">
              <div className="section-tag text-[11px] mb-4">SHADE FAMILY</div>
              <div className="space-y-2.5 mb-6">
                {['All shades','Greens','Yellows','Browns','Blues','Pinks','Reds'].map((l) => (
                  <ShadeCheck key={l} label={l}/>
                ))}
              </div>

              <div className="section-tag text-[11px] mb-3">LIGHTNESS</div>
              <input type="range" min={0} max={100} value={lightness}
                onChange={(e) => setLightness(Number(e.target.value))}
                className="w-full accent-blue mb-1"/>
              <div className="flex justify-between text-[11px] text-gray-text mb-6">
                <span>Light</span><span>Dark</span>
              </div>

              <div className="section-tag text-[11px] mb-3">FINISH PREVIEW</div>
              <div className="flex gap-1.5">
                {(['Matt','Gloss','Silk'] as const).map((f) => (
                  <button key={f} onClick={() => setFinish(f)}
                    className={`flex-1 py-1.5 rounded-md text-[11px] font-head font-semibold border cursor-pointer transition-all
                      ${finish===f ? 'bg-blue text-white border-blue' : 'bg-white text-gray-700 border-gray-line hover:border-blue'}`}>
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* ── COLOR GRID ── */}
          <div className="flex-1">
            {visibleRows.map((row, ri) => (
              <div key={ri} className="flex flex-wrap gap-1.5 mb-1.5">
                {row.map((color) => (
                  <button key={color} onClick={() => setSelectedColor(selectedColor===color ? null : color)}
                    title={color}
                    className={`w-9 h-9 rounded-md cursor-pointer transition-all duration-150 flex-shrink-0
                      ${selectedColor===color ? 'ring-2 ring-offset-1 ring-blue scale-110' : 'hover:scale-105'}`}
                    style={{ background:color }}
                  />
                ))}
              </div>
            ))}

            {/* Selected color info */}
            {selectedColor && (
              <div className="mt-4 p-4 rounded-xl border border-blue/30 bg-blue-pale flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex-shrink-0" style={{ background:selectedColor }}/>
                <div>
                  <div className="font-head font-bold text-navy text-[14px]">{selectedColor.toUpperCase()}</div>
                  <div className="text-gray-text text-[12px] mt-0.5">Finish: {finish}</div>
                </div>
                <Link to="/contact" className="btn btn-blue rounded-md px-4 py-2 text-[12px] font-bold ml-auto">
                  ORDER THIS COLOR
                </Link>
              </div>
            )}

            {/* Load more */}
            <button onClick={() => setShowCount(c => c + 9)}
              className="mt-6 w-full border-2 border-gray-line rounded-xl py-3.5 text-[13px] font-head font-bold text-blue
                         hover:border-blue transition-colors flex items-center justify-center gap-2 bg-transparent cursor-pointer">
              LOAD MORE SHADES
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── WHY CHROMATEX COLORS ── */}
      <ScrollReveal variant="fade-up">
        <section className="bg-off-white py-12 px-4 border-t border-gray-line">
          <h2 className="font-head font-bold text-navy text-[clamp(20px,3vw,30px)] text-center mb-8">
            Why Choose Chromatex Colors?
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 max-w-[900px] mx-auto">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-xl border border-gray-line p-5 text-center shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200">
                <div className="icon-circle mx-auto mb-3 text-xl">{f.icon}</div>
                <div className="font-head font-bold text-navy text-[13px] mb-2">{f.title}</div>
                <div className="text-gray-text text-[12px] leading-[1.6]">{f.desc}</div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>
    </>
  )
}
