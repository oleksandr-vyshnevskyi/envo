import { useLayoutEffect, useRef, type RefObject } from 'react'

type Options = { x?: number; y?: number; step?: number }

export const useEntrance = (
  ref: RefObject<HTMLElement | null>,
  trigger: string | number,
  { x = 0, y = 14, step = 45 }: Options = {},
) => {
  const last = useRef(trigger)

  useLayoutEffect(() => {
    if (last.current === trigger) return
    last.current = trigger
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const animations = [...(ref.current?.children ?? [])].map((element, index) =>
      element.animate(
        { opacity: [0, 1], translate: [`${x}px ${y}px`, '0 0'] },
        {
          duration: 480,
          delay: Math.min(index, 6) * step,
          easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
          fill: 'backwards',
        },
      ),
    )
    return () => animations.forEach((animation) => animation.cancel())
  }, [ref, trigger, x, y, step])
}
