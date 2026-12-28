'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

export const ScrollEffects = () => {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!document.querySelector('[data-parallax], [data-grow]')) return

    let isActive = true
    let revert = () => {}

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      if (!isActive) return

      gsap.registerPlugin(ScrollTrigger)
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
          gsap.to(element, {
            yPercent: Number(element.dataset.parallax),
            ease: 'none',
            scrollTrigger: {
              trigger: element.closest('section'),
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          })
        })
        gsap.utils.toArray<HTMLElement>('[data-grow]').forEach((element) => {
          if (element.getBoundingClientRect().top < window.innerHeight) return
          gsap.from(element, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 1.4,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: element, start: 'top 80%', once: true },
          })
        })
      })
      revert = () => context.revert()
    }

    const canIdle = 'requestIdleCallback' in window
    const id = canIdle ? window.requestIdleCallback(start) : window.setTimeout(start, 300)

    return () => {
      isActive = false
      if (canIdle) window.cancelIdleCallback(id as number)
      else window.clearTimeout(id as number)
      revert()
    }
  }, [pathname])

  return null
}
