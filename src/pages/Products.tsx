import { useState } from 'react'
import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'

const ArrowIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
const CartIcon  = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>

interface Product {
  id: number; name: string; type: string; price: string
  sizes: string[]; color: string; accent: string; label: string
  category: string; finish: string; base: string
}

const allProducts: Product[] = [
  { id:1,  name:'Premium Interior Emulsion',         type:'Interior Paint',  price:'₦18,500', sizes:['5L','10L','20L','40L'], color:'#1A3E8A', accent:'#F0A818', label:'PREMIUM\nINTERIOR\nEMULSION',  category:'Interior Paints', finish:'Matt',      base:'Water Based'   },
  { id:2,  name:'Premium Interior Silk',             type:'Interior Paint',  price:'₦20,300', sizes:['5L','10L','20L','40L'], color:'#F0A818', accent:'#1A3E8A', label:'PREMIUM\nINTERIOR\nSILK',     category:'Interior Paints', finish:'Silk',      base:'Water Based'   },
  { id:3,  name:'Premium Exterior Matt',             type:'Exterior Paint',  price:'₦19,800', sizes:['5L','10L','20L','40L'], color:'#2D7A3A', accent:'#F0A818', label:'PREMIUM\nEXTERIOR\nMATT',     category:'Exterior Paints', finish:'Matt',      base:'Water Based'   },
  { id:4,  name:'Premium Exterior Acrylic Emulsion', type:'Exterior Paint',  price:'₦22,000', sizes:['5L','10L','20L','40L'], color:'#1A1A1A', accent:'#F0A818', label:'EXTERIOR\nACRYLIC\nEMULSION', category:'Exterior Paints', finish:'Eggshell',  base:'Water Based'   },
  { id:5,  name:'Premium Interior Lux',              type:'Interior Paint',  price:'₦24,500', sizes:['5L','10L','20L','40L'], color:'#2D7A3A', accent:'#F0A818', label:'INTERIOR\nLUXURY\nEMULSION',  category:'Interior Paints', finish:'Satin',     base:'Water Based'   },
  { id:6,  name:'Luxury Emulsion',                   type:'Interior Paint',  price:'₦26,000', sizes:['5L','10L','20L','40L'], color:'#6B3FA0', accent:'#F0A818', label:'LUXURY\nEMULSION',            category:'Interior Paints', finish:'Gloss',     base:'Solvent Based' },
  { id:7,  name:'Premium Primer',                    type:'Primer',          price:'₦15,000', sizes:['5L','10L','20L','40L'], color:'#D4600A', accent:'#1A3E8A', label:'INTERIOR\nPRIMER\nSEALER',    category:'Primers & Sealers',finish:'Matt',     base:'Water Based'   },
  { id:8,  name:'Epoxy Metal Primer',                type:'Primer',          price:'₦17,500', sizes:['5L','10L','20L','40L'], color:'#2A7A8A', accent:'#F0A818', label:'EPOXY\nMETAL\nPRIMER',        category:'Primers & Sealers',finish:'Matt',     base:'Solvent Based' },
  { id:9,  name:'Standard Silk',                     type:'Interior Paint',  price:'₦14,200', sizes:['5L','10L','20L','40L'], color:'#1A1A1A', accent:'#F0A818', label:'STANDARD\nSILK',             category:'Interior Paints', finish:'Silk',      base:'Water Based'   },
]

const PaintCanSm = ({ color, accent, label }: { color:string; accent:string; label:string }) => (
  <div className="w-20 h-28 rounded-b-lg rounded-t-sm relative flex flex-col items-center justify-end pb-2 shadow-md flex-shrink-0" style={{ background:color }}>
    <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-10 h-5 border-t-[3px] border-l-[3px] border-r-[3px] rounded-t-full" style={{ borderColor:accent }}/>
    <div className="w-full px-1">
      <div className="bg-white/15 rounded px-1 py-0.5 text-center">
        <div className="text-white font-head font-bold text-[6px] tracking-wider leading-tight whitespace-pre-line">{label}</div>
      </div>
    </div>
  </div>
)

const features = [
  { icon:'🛡️', title:'PREMIUM QUALITY',         desc:'Superior performance you can trust.'               },
  { icon:'🎨', title:'RICH & VIBRANT COLORS',   desc:'Beautiful shades for every space and style.'       },
  { icon:'✅', title:'LONG LASTING PROTECTION', desc:'Durable finish that keeps walls looking new.'       },
  { icon:'🌿', title:'ECO FRIENDLY',            desc:'Low VOC, safe for you and your family.'             },
]

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<string[]>(['Interior Paints'])
  const [activeFinish,   setActiveFinish]   = useState<string[]>([])
  const [activeBase,     setActiveBase]     = useState<string[]>([])
  const [activeSizes,    setActiveSizes]    = useState<string[]>([])
  const [sortBy,         setSortBy]         = useState('Popularity')

  const toggle = (arr: string[], val: string, set: (v:string[])=>void) => {
    set(arr.includes(val) ? arr.filter(x=>x!==val) : [...arr, val])
  }

  const clearAll = () => { setActiveCategory([]); setActiveFinish([]); setActiveBase([]); setActiveSizes([]) }

  const filtered = allProducts.filter(p =>
    (activeCategory.length===0 || activeCategory.includes(p.category)) &&
    (activeFinish.length===0   || activeFinish.includes(p.finish))     &&
    (activeBase.length===0     || activeBase.includes(p.base))
  )

  const CheckBox = ({ label, arr, set }: { label:string; arr:string[]; set:(v:string[])=>void }) => (
    <label className="flex items-center gap-2 text-[13px] text-gray-700 cursor-pointer hover:text-blue transition-colors">
      <input type="checkbox" checked={arr.includes(label)} onChange={() => toggle(arr, label, set)}
        className="accent-blue w-3.5 h-3.5" />
      {label}
    </label>
  )

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative bg-blue pt-[68px] overflow-hidden min-h-[240px] flex items-center">
        <img src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?fit=crop&w=800&q=80"
             alt="Paint products" className="absolute right-0 bottom-0 h-full w-1/2 object-cover opacity-70"/>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-dark/95 via-blue/85 to-transparent"/>
        <div className="wrap relative z-10 py-10">
          <div className="breadcrumb mb-3">Home &gt; Products</div>
          <div className="section-tag text-gold text-[11px]">OUR PRODUCTS</div>
          <h1 className="font-head font-extrabold text-white text-[clamp(26px,4vw,48px)] leading-[1.1] mt-1 mb-2">
            Premium Paints<br/>For Every Surface
          </h1>
          <div className="w-12 h-1 bg-gold rounded-full mb-4"/>
          <p className="text-white/75 text-[14px] max-w-[380px] leading-[1.7] mb-6">
            Discover a wide range of premium quality paint designed to protect and beautify every surface.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/products" className="btn btn-gold rounded-md px-5 py-2.5 text-[13px] font-bold uppercase">
              BROWSE PRODUCTS <ArrowIcon/>
            </Link>
            <Link to="/color-gallery" className="btn btn-outline-white rounded-md px-5 py-2.5 text-[13px] font-bold uppercase">
              VIEW COLORS <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1" stroke="white" strokeWidth="2"/><rect x="14" y="3" width="7" height="7" rx="1" stroke="white" strokeWidth="2"/><rect x="3" y="14" width="7" height="7" rx="1" stroke="white" strokeWidth="2"/><rect x="14" y="14" width="7" height="7" rx="1" stroke="white" strokeWidth="2"/></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FEATURES BAR ── */}
      <ScrollReveal variant="fade-in">
        <section className="bg-white border-b border-gray-line">
          <div className="wrap">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
              {features.map((f, i) => (
                <div key={f.title}
                  className={`flex flex-col items-center text-center p-5 ${i < features.length-1 ? 'border-r border-gray-line' : ''}`}>
                  <div className="icon-circle mb-3 text-xl">{f.icon}</div>
                  <div className="font-head font-bold text-navy text-[11px] tracking-wide uppercase mb-1">{f.title}</div>
                  <div className="text-gray-text text-[11px] leading-[1.5]">{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── PRODUCTS GRID ── */}
      <section className="bg-off-white py-8">
        <div className="wrap">
          {/* Count + Sort */}
          <div className="flex items-center justify-between mb-6">
            <div className="text-[13px] font-head text-gray-text">
              Showing 1 – {filtered.length} of {allProducts.length} products
            </div>
            <div className="flex items-center gap-2">
              <button className="hidden md:flex items-center gap-2 border border-gray-line rounded-md px-3 py-2 text-[12px] font-head text-gray-700 bg-white hover:border-blue transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M7 12h10M11 18h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                FILTERS
              </button>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-line rounded-md px-3 py-2 text-[12px] font-head text-gray-700 bg-white outline-none cursor-pointer hover:border-blue transition-colors">
                <option>SORT BY: Popularity</option>
                <option>SORT BY: Price Low–High</option>
                <option>SORT BY: Price High–Low</option>
                <option>SORT BY: Newest</option>
              </select>
            </div>
          </div>

          <div className="flex gap-6">
            {/* ── SIDEBAR FILTERS (desktop) ── */}
            <aside className="hidden lg:block w-44 flex-shrink-0">
              <div className="bg-white rounded-xl border border-gray-line p-5 sticky top-24">
                <div className="section-tag text-[11px] mb-4">FILTER BY</div>

                <div className="mb-5">
                  <div className="font-head font-semibold text-navy text-[12px] mb-3">Category</div>
                  <div className="space-y-2">
                    {['Interior Paints','Exterior Paints','Primers & Sealers','Wood & Metal Finishes'].map(l => (
                      <CheckBox key={l} label={l} arr={activeCategory} set={setActiveCategory}/>
                    ))}
                  </div>
                </div>

                <div className="mb-5">
                  <div className="font-head font-semibold text-navy text-[12px] mb-3">Finish</div>
                  <div className="space-y-2">
                    {['Matt','Eggshell','Satin','Gloss'].map(l => (
                      <CheckBox key={l} label={l} arr={activeFinish} set={setActiveFinish}/>
                    ))}
                  </div>
                </div>

                <div className="mb-5">
                  <div className="font-head font-semibold text-navy text-[12px] mb-3">Base</div>
                  <div className="space-y-2">
                    {['Water Based','Solvent Based'].map(l => (
                      <CheckBox key={l} label={l} arr={activeBase} set={setActiveBase}/>
                    ))}
                  </div>
                </div>

                <div className="mb-5">
                  <div className="font-head font-semibold text-navy text-[12px] mb-3">Pack Size</div>
                  <div className="space-y-2">
                    {['5L','10L','20L','40L','80L'].map(l => (
                      <CheckBox key={l} label={l} arr={activeSizes} set={setActiveSizes}/>
                    ))}
                  </div>
                </div>

                <button onClick={clearAll}
                  className="w-full border border-gray-line rounded-md py-2 text-[12px] font-head text-gray-600 hover:border-blue hover:text-blue transition-colors bg-transparent cursor-pointer">
                  Clear Filters
                </button>
              </div>
            </aside>

            {/* ── PRODUCT CARDS ── */}
            <div className="flex-1">
              {/* Desktop: 3-col grid */}
              <div className="hidden lg:grid grid-cols-3 gap-5">
                {filtered.map((p) => (
                  <div key={p.id} className="bg-white rounded-xl border border-gray-line shadow-card overflow-hidden group hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200">
                    <div className="h-44 bg-off-white flex items-center justify-center p-6">
                      <PaintCanSm color={p.color} accent={p.accent} label={p.label}/>
                    </div>
                    <div className="p-4">
                      <div className="font-head font-bold text-navy text-[14px] mb-1">{p.name}</div>
                      <div className="text-gray-text text-[11px] mb-3">{p.type}</div>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {p.sizes.map(s => (
                          <span key={s} className="border border-gray-line rounded px-2 py-0.5 text-[10px] font-head font-semibold text-gray-600 cursor-pointer hover:border-blue hover:text-blue transition-colors">{s}</span>
                        ))}
                      </div>
                      <Link to="#" className="btn btn-outline-blue rounded-md w-full justify-center text-[12px] py-2 px-4">
                        VIEW DETAILS <ArrowIcon/>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile: list */}
              <div className="lg:hidden flex flex-col gap-4">
                {filtered.map((p) => (
                  <div key={p.id} className="bg-white rounded-xl border border-gray-line shadow-card p-4 flex items-center gap-4">
                    <div className="h-24 w-20 bg-off-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <PaintCanSm color={p.color} accent={p.accent} label={p.label}/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-head font-bold text-navy text-[14px] mb-0.5">{p.name}</div>
                      <span className="inline-block border border-gray-line rounded-full px-2 py-0.5 text-[10px] font-head text-gray-500 mb-2">{p.type.split(' ')[0]}</span>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {p.sizes.map(s => (
                          <span key={s} className="border border-gray-line rounded px-1.5 py-0.5 text-[10px] font-head text-gray-600">{s}</span>
                        ))}
                      </div>
                      <div className="font-head font-bold text-blue text-[15px] mb-2">{p.price}</div>
                    </div>
                    <button className="flex items-center gap-1.5 border border-gray-line rounded-lg px-3 py-2 text-[11px] font-head text-gray-700 hover:border-blue hover:text-blue transition-colors flex-shrink-0 bg-transparent cursor-pointer">
                      <CartIcon/> ADD TO CART
                    </button>
                  </div>
                ))}
              </div>

              {/* View all */}
              <div className="flex justify-center mt-8">
                <button className="btn btn-outline-blue rounded-md px-8 py-3 text-[13px] font-bold uppercase w-full lg:w-auto justify-center">
                  VIEW ALL PRODUCTS
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BOTTOM CARDS ── */}
      <ScrollReveal variant="fade-up">
        <section className="bg-white py-8 px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[900px] mx-auto mb-5">
            <div className="rounded-xl bg-off-white border border-gray-line p-5 flex items-start gap-4">
              <div className="icon-circle flex-shrink-0">📧</div>
              <div>
                <div className="font-head font-bold text-navy text-[14px] mb-1">Stay Inspired</div>
                <div className="text-gray-text text-[12px] mb-4">Get the latest color trends, painting tips and exclusive offers straight to your inbox</div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input type="email" placeholder="Enter your email address"
                    className="flex-1 w-full border border-gray-line rounded-md px-3 py-2.5 text-[13px] outline-none focus:border-blue transition-colors"/>
                  <button className="btn btn-blue rounded-md px-5 py-2.5 text-[13px] font-bold uppercase w-full sm:w-auto justify-center">SUBSCRIBE</button>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-off-white border border-gray-line p-5 flex items-start gap-4">
              <div className="icon-circle flex-shrink-0">🎧</div>
              <div>
                <div className="font-head font-bold text-blue text-[14px] mb-1">Need Help Choosing?</div>
                <div className="text-gray-text text-[12px] mb-4">Our paint experts are here to help you find the right product.</div>
                <Link to="/contact" className="btn btn-gold rounded-md px-5 py-2.5 text-[12px] font-bold uppercase">
                  CONTACT US 📞
                </Link>
              </div>
            </div>
          </div>

          {/* Find store banner */}
          <div className="bg-blue rounded-xl p-5 flex items-center gap-4 max-w-[900px] mx-auto">
            <div className="icon-circle flex-shrink-0">📍</div>
            <div className="flex-1">
              <div className="font-head font-bold text-white text-[15px]">Find Chromatex Near You</div>
              <div className="text-white/65 text-[12px] mt-0.5">Locate our stores and color experts near you.</div>
            </div>
            <Link to="/contact" className="btn btn-gold rounded-md px-4 py-2.5 text-[12px] font-bold uppercase flex-shrink-0">
              FIND A STORE <ArrowIcon/>
            </Link>
          </div>
        </section>
      </ScrollReveal>
    </>
  )
}
