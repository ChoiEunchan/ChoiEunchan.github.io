import { createContext, useLayoutEffect, useRef, useState } from 'react'
import styles from './PageTransition.module.css'

export const PagePhase = createContext('active')

const timing = {
  duration: 480,
  easing: 'cubic-bezier(.32, 0, .18, 1)',
  // Keep the outgoing content offscreen until React unmounts it.
  fill: 'both',
}

function slide(outgoing, incoming, direction) {
  const width = direction * incoming.clientWidth
  const animations = []
  const move = (node, start, end) => {
    animations.push(
      node.animate([{ transform: start }, { transform: end }], timing),
    )
  }

  const oldPhoto = outgoing.querySelector('[data-portrait]')
  const newPhoto = incoming.querySelector('[data-portrait]')
  let exit = outgoing
  let enter = incoming

  // Slide the text separately when both screens share the portrait.
  if (oldPhoto && newPhoto) {
    const from = oldPhoto.getBoundingClientRect()
    const to = newPhoto.getBoundingClientRect()
    oldPhoto.style.visibility = 'hidden'
    exit = oldPhoto.parentElement.querySelector(':scope > div')
    enter = newPhoto.parentElement.querySelector(':scope > div')
    move(
      newPhoto,
      `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`,
      'none',
    )
  }
  move(exit, 'none', `translateX(${-width}px)`)
  move(enter, `translateX(${width}px)`, 'none')
  return animations
}

export default function PageTransition({ index, contentProps, children }) {
  const outgoing = useRef(null)
  const [current, setCurrent] = useState({ index, children })
  const [previous, setPrevious] = useState(null)

  // Keep the outgoing page mounted at its original scroll position.
  if (current.index !== index) {
    setPrevious(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? null
        : current,
    )
    setCurrent({ index, children })
  }

  const incoming = contentProps.ref
  useLayoutEffect(() => {
    if (!previous) return
    const animations = slide(
      outgoing.current,
      incoming.current,
      Math.sign(index - previous.index),
    )
    const last = animations.at(-1)
    last.onfinish = () => setPrevious(null)
    return () => {
      last.onfinish = null
      animations.forEach((animation) => animation.cancel())
    }
  }, [previous, index, incoming])

  return (
    <div className={styles.stage}>
      {previous && (
        <main
          key={previous.index}
          ref={outgoing}
          className={styles.frame}
          inert
          aria-hidden="true"
        >
          <PagePhase.Provider value="leaving">
            {previous.children}
          </PagePhase.Provider>
        </main>
      )}
      <main key={index} className={styles.frame} {...contentProps}>
        <PagePhase.Provider value={previous ? 'entering' : 'active'}>
          {children}
        </PagePhase.Provider>
      </main>
    </div>
  )
}
