import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
type Variant = 'fade-up'|'fade-in'|'fade-left'|'fade-right'|'scale-up'
interface Props { children:ReactNode; className?:string; variant?:Variant; delay?:number; immediate?:boolean; stagger?:boolean }
export default function ScrollReveal({ children,className='',variant='fade-up',delay=0,immediate=false,stagger=false }:Props) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    if (immediate) { requestAnimationFrame(() => el.classList.add('is-visible')); return }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { requestAnimationFrame(() => el.classList.add('is-visible')); obs.disconnect() } }, { threshold:0.07, rootMargin:'0px 0px -4% 0px' })
    obs.observe(el); return () => obs.disconnect()
  }, [immediate])
  const style:CSSProperties|undefined = delay > 0 ? { transitionDelay:`${delay}ms` } : undefined
  return (
    <div ref={ref} className={['scroll-reveal',`scroll-reveal--${variant}`,immediate?'is-visible':'',stagger?'scroll-reveal--stagger':'',className].filter(Boolean).join(' ')} style={style}>
      {children}
    </div>
  )
}
