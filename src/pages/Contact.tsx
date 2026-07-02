import { useState, type FormEvent, type ChangeEvent } from 'react'
import ScrollReveal from '../components/ScrollReveal'

const ArrowIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>

interface FormData { name:string; email:string; phone:string; subject:string; reason:string; message:string; agreed:boolean }

const contactItems = [
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.5 12a19.79 19.79 0 01-3.07-8.67A2 2 0 013.41 2h3a2 2 0 012 1.72c.13 1 .37 1.97.72 2.9a2 2 0 01-.45 2.11L7.09 9.91a16 16 0 006 6l1.18-1.18a2 2 0 012.11-.45c.93.35 1.9.59 2.9.72A2 2 0 0122 16.92z" stroke="white" strokeWidth="1" strokeLinecap="round"/></svg>,
    title:'Customer Support', detail:'234-9155-6989-790', sub:'Mon-Sat: 9am-7pm',
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="2" y="4" width="20" height="16" rx="2" stroke="white" strokeWidth="2"/><path d="M2 7l10 7 10-7" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>,
    title:'Email Us', detail:'info@Chromatexpaints.com', sub:'We reply within 24 hours',
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" fill="white"/></svg>,
    title:'Head Office', detail:'Chromatex Paints Pvt. Ltd.', sub:'123, Color Street, PortHarcourt, Dibuo-5210 Nigeria',
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/><path d="M12 6v6l4 2" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>,
    title:'Business Hours', detail:'Mon-Sat:9am-7pm', sub:'Sunday: Closed',
  },
]

const faqs = [
  'What are your business hours?',
  'Do you offer home color consultation?',
  'How can I become a dealer?',
  'What areas do you deliver to?',
]

export default function Contact() {
  const [form, setForm] = useState<FormData>({ name:'', email:'', phone:'', subject:'', reason:'', message:'', agreed:false })
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [email, setEmail] = useState('')
  const [formOpen, setFormOpen] = useState(true)
  const [infoOpen, setInfoOpen] = useState(true)

  const change = (e: ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value }))
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // 🔌 BACKEND: POST /api/contact → { name, email, phone, subject, reason, message }
    console.log('Contact form:', form)
    setSubmitted(true)
  }

  const inputCls = `w-full border border-gray-line rounded-lg px-4 py-3 text-[13px] font-head outline-none
                    focus:border-blue transition-colors placeholder-gray-light bg-white`

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative bg-blue pt-[68px] overflow-hidden min-h-[230px] flex items-center">
        <img src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?fit=crop&w=800&q=80"
             alt="Paint products" className="absolute right-0 bottom-0 h-full w-1/2 object-cover object-left opacity-75"/>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-dark/95 via-blue/85 to-blue/20"/>
        <div className="wrap relative z-10 py-10">
          <div className="breadcrumb mb-3">Home &gt; Contact Us</div>
          <h1 className="font-head font-extrabold text-white text-[clamp(28px,5vw,52px)] leading-[1.1] mb-2">
            Contact Us
          </h1>
          <div className="w-10 h-1 bg-gold rounded-full mb-4"/>
          <p className="font-head font-bold text-white text-[clamp(14px,2vw,20px)] mb-2 max-w-[400px]">
            We're here to help you with all your painting needs.
          </p>
          <p className="text-white/65 text-[13px] max-w-[380px] leading-[1.7]">
            Have a question, need expert advice, or looking for product information? Get in touch with us.
          </p>
        </div>
      </section>

      {/* ── FORM + INFO (DESKTOP: side by side / MOBILE: accordion) ── */}
      <section className="bg-off-white py-8 px-4">
        <div className="max-w-[960px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-5">

            {/* ── SEND MESSAGE FORM ── */}
            <div className="flex-1 bg-white rounded-2xl border border-gray-line shadow-card overflow-hidden">
              {/* Accordion header */}
              <button onClick={() => setFormOpen(!formOpen)}
                className="w-full flex items-center justify-between p-5 bg-transparent border-none cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="icon-circle-sm">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <rect x="2" y="4" width="20" height="16" rx="2" stroke="white" strokeWidth="2"/>
                      <path d="M2 7l10 7 10-7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-head font-bold text-navy text-[15px] text-left">Send Us a Message</div>
                    <div className="text-gray-text text-[12px] text-left">Fill out the form below and our team will get back to you shortly.</div>
                  </div>
                </div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={`transition-transform flex-shrink-0 ${formOpen ? 'rotate-180' : ''}`}>
                  <path d="M18 15l-6-6-6 6" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {formOpen && (
                <div className="px-5 pb-6">
                  {submitted ? (
                    <div className="text-center py-8">
                      <div className="w-14 h-14 rounded-full bg-blue flex items-center justify-center mx-auto mb-4 text-white text-2xl">✓</div>
                      <div className="font-head font-bold text-navy text-[18px] mb-2">Message Sent!</div>
                      <p className="text-gray-text text-[14px] mb-4">We'll get back to you within 24 hours.</p>
                      <button onClick={() => setSubmitted(false)} className="btn btn-blue rounded-lg px-5 py-2.5 text-[13px]">
                        Send Another
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={submit} className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <input name="name" type="text" placeholder="Your name*" value={form.name} onChange={change} required className={inputCls}/>
                        <input name="email" type="email" placeholder="Email Address*" value={form.email} onChange={change} required className={inputCls}/>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <input name="phone" type="tel" placeholder="Phone number" value={form.phone} onChange={change} className={inputCls}/>
                        <input name="subject" type="text" placeholder="Subject" value={form.subject} onChange={change} className={inputCls}/>
                      </div>
                      <div>
                        <div className="text-[12px] font-head text-gray-700 mb-1">How can we help you?*</div>
                        <select name="reason" value={form.reason} onChange={change} required
                          className={`${inputCls} ${!form.reason ? 'text-gray-light' : ''}`}>
                          <option value="">Select an option</option>
                          <option>Product Enquiry</option>
                          <option>Find a Store</option>
                          <option>Color Consultation</option>
                          <option>Become a Dealer</option>
                          <option>Technical Support</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div>
                        <div className="text-[12px] font-head text-gray-700 mb-1">Your Message*</div>
                        <textarea name="message" rows={4} placeholder="Type your message here...."
                          value={form.message} onChange={change} required
                          className={`${inputCls} resize-none`}/>
                      </div>
                      <label className="flex items-start gap-2 cursor-pointer">
                        <input type="checkbox" name="agreed" checked={form.agreed} onChange={change} required
                          className="accent-blue w-4 h-4 mt-0.5 flex-shrink-0"/>
                        <span className="text-[12px] text-gray-text">
                          I agree to the{' '}
                          <a href="#" className="text-blue font-semibold no-underline hover:underline">Privacy Policy</a>
                          {' '}and{' '}
                          <a href="#" className="text-blue font-semibold no-underline hover:underline">Terms &amp; Conditions</a>
                        </span>
                      </label>
                      <button type="submit"
                        className="btn btn-gold rounded-lg px-6 py-3 text-[13px] font-bold uppercase tracking-wide">
                        SEND MESSAGE
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>

            {/* ── CONTACT INFO ── */}
            <div className="lg:w-72 flex-shrink-0 bg-white rounded-2xl border border-gray-line shadow-card overflow-hidden">
              <button onClick={() => setInfoOpen(!infoOpen)}
                className="w-full flex items-center justify-between p-5 bg-transparent border-none cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="icon-circle-sm">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.5 12a19.79 19.79 0 01-3.07-8.67A2 2 0 013.41 2h3a2 2 0 012 1.72c.13 1 .37 1.97.72 2.9a2 2 0 01-.45 2.11L7.09 9.91a16 16 0 006 6l1.18-1.18a2 2 0 012.11-.45c.93.35 1.9.59 2.9.72A2 2 0 0122 16.92z" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className="font-head font-bold text-navy text-[15px]">Contact Information</div>
                </div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={`transition-transform flex-shrink-0 ${infoOpen ? 'rotate-180' : ''}`}>
                  <path d="M18 15l-6-6-6 6" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {infoOpen && (
                <div className="px-5 pb-5 space-y-1">
                  {contactItems.map((item, i) => (
                    <div key={item.title}>
                      <div className="flex items-start gap-3 py-3">
                        <div className="icon-circle-outline flex-shrink-0">{item.icon}</div>
                        <div>
                          <div className="font-head font-bold text-blue text-[13px]">{item.title}</div>
                          <div className="font-head font-semibold text-navy text-[12px] mt-0.5">{item.detail}</div>
                          <div className="text-gray-text text-[11px] mt-0.5 leading-snug">{item.sub}</div>
                        </div>
                      </div>
                      {i < contactItems.length - 1 && <div className="h-px bg-gray-line"/>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FIND A STORE BANNER ── */}
      <ScrollReveal variant="fade-in">
        <section className="bg-blue mx-4 mb-5 rounded-xl p-5 flex items-center gap-4 max-w-[960px] lg:mx-auto">
          <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/>
            </svg>
          </div>
          <div className="flex-1">
            <div className="font-head font-bold text-white text-[16px]">Find a Store Near You</div>
            <div className="text-white/65 text-[12px] mt-0.5">Locate our store and experience our wide range of premium paints.</div>
          </div>
          <button className="btn btn-gold rounded-md px-5 py-2.5 text-[13px] font-bold uppercase flex-shrink-0">
            FIND A STORE <ArrowIcon/>
          </button>
        </section>
      </ScrollReveal>

      {/* ── FAQ + STILL HAVE QUESTIONS ── */}
      <ScrollReveal variant="fade-up">
        <section className="bg-white py-6 px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-[960px] mx-auto">

            {/* FAQ Accordion */}
            <div className="bg-white rounded-2xl border border-gray-line shadow-card p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="icon-circle-sm">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
                    <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="12" cy="17" r="0.5" fill="white" stroke="white"/>
                  </svg>
                </div>
                <div className="font-head font-bold text-navy text-[15px]">Frequently Asked Questions</div>
              </div>
              <div className="w-10 h-1 bg-gold rounded-full mb-4"/>
              <div className="space-y-1">
                {faqs.map((q, i) => (
                  <div key={i}>
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between py-3 text-left bg-transparent border-none cursor-pointer group">
                      <span className="text-[13px] font-head text-navy group-hover:text-blue transition-colors">{q}</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 text-gray-400 group-hover:text-blue transition-colors">
                        <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                    {openFaq === i && (
                      <div className="pb-3 text-[12px] text-gray-text leading-[1.65]">
                        {i===0 && 'Our business hours are Monday to Saturday, 9am to 7pm. We are closed on Sundays.'}
                        {i===1 && 'Yes! We offer professional home color consultation services. Contact us to schedule a session with our color experts.'}
                        {i===2 && 'To become a Chromatex dealer, fill out our contact form selecting "Become a Dealer" or call our customer support line.'}
                        {i===3 && 'We deliver across Nigeria. Contact us with your location to confirm delivery availability and timelines in your area.'}
                      </div>
                    )}
                    {i < faqs.length - 1 && <div className="h-px bg-gray-line"/>}
                  </div>
                ))}
              </div>
            </div>

            {/* Still have questions */}
            <div className="bg-white rounded-2xl border border-gray-line shadow-card p-5 flex flex-col">
              <div className="flex items-center gap-3 mb-2">
                <div className="icon-circle-sm">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="font-head font-bold text-navy text-[15px]">Still have questions?</div>
              </div>
              <div className="w-10 h-1 bg-gold rounded-full mb-4"/>
              <p className="text-gray-text text-[13px] leading-[1.7] mb-6 flex-1">
                Our support team is just a call or Message away
              </p>
              <div className="relative hidden lg:block mb-5">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?fit=crop&w=400&h=200&q=80"
                     alt="Support agent" className="w-full h-32 object-cover object-top rounded-xl"/>
                <div className="absolute bottom-2 right-2 bg-white rounded-full px-2 py-1 flex items-center gap-1 shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"/>
                  <span className="text-[10px] font-head font-semibold text-navy">Online Now</span>
                </div>
              </div>
              <button className="btn btn-outline-blue rounded-lg px-5 py-3 text-[13px] font-bold uppercase justify-center">
                CONTACT SUPPORT 📞
              </button>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── STAY UPDATED ── */}
      <ScrollReveal variant="fade-up">
        <section className="bg-off-white py-6 px-4 border-t border-gray-line">
          <div className="max-w-[960px] mx-auto bg-white rounded-2xl border border-gray-line shadow-card p-5">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="icon-circle">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="4" width="20" height="16" rx="2" stroke="white" strokeWidth="2"/>
                    <path d="M2 7l10 7 10-7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <div className="font-head font-bold text-blue text-[15px]">Stay Updated</div>
                  <div className="text-gray-text text-[12px] mt-0.5">Subscribe to our newsletter, for tips, trends and exclusive offers</div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 flex-1 w-full">
                <input type="email" placeholder="Enter your email address" value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 w-full border border-gray-line rounded-lg px-4 py-3 text-[13px] outline-none focus:border-blue transition-colors"/>
                <button
                  onClick={() => { if(email) { setEmail(''); alert('Subscribed! 🎉') } }}
                  className="btn btn-blue rounded-lg px-5 py-3 text-[13px] font-bold uppercase w-full sm:w-auto justify-center flex-shrink-0">
                  SUBSCRIBE
                </button>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </>
  )
}
