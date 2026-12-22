import { useContext, useLayoutEffect, useRef, useState } from 'react'
import { PagePhase } from '../layout/PageTransition'
import styles from './ProjectTitle.module.css'

function FullscreenTitle({ name, target, onComplete }) {
  const label = useRef(null)
  const phase = useContext(PagePhase)

  useLayoutEffect(() => {
    const node = label.current
    const fit = () => {
      node.style.fontSize = '100px'
      const box = node.getBoundingClientRect()
      const ratio = Math.min(
        (window.innerWidth * 0.8) / box.width,
        (window.innerHeight * 0.85) / box.height,
      )
      node.style.fontSize = 100 * ratio + 'px'
    }

    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [name])

  useLayoutEffect(() => {
    // The frame carries the title during the swipe. Hold only after arrival.
    if (phase !== 'active') return
    const node = label.current
    let animation
    const timer = setTimeout(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        onComplete(true)
        return
      }
      const from = node.getBoundingClientRect()
      const to = target.current.getBoundingClientRect()
      const x = to.left - from.left
      const y = to.top - from.top
      animation = node.animate(
        [
          { transform: 'none' },
          {
            transform: `translate(${x}px, ${y}px) scale(${to.width / from.width})`,
          },
        ],
        {
          duration: 620,
          easing: 'cubic-bezier(.45,0,.18,1)',
          fill: 'forwards',
        },
      )
      animation.onfinish = () => onComplete(true)
    }, 250)

    return () => {
      clearTimeout(timer)
      animation?.cancel()
    }
  }, [phase, target, onComplete])

  return (
    <div className={styles.overlay} aria-hidden="true">
      <span ref={label}>{name}</span>
    </div>
  )
}

export default function ProjectTitle({ title }) {
  const [finished, setFinished] = useState(false)
  const name = useRef(null)
  const [shortName, expansion] = title.split(' : ', 2)
  return (
    <>
      <h2 className={finished ? styles.ready : styles.waiting}>
        <span className={styles.name} ref={name}>
          {shortName}
        </span>
        {expansion && <span> : {expansion}</span>}
      </h2>
      {!finished && (
        <FullscreenTitle
          name={shortName}
          target={name}
          onComplete={setFinished}
        />
      )}
    </>
  )
}
