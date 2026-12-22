import { useState, useRef, useEffect } from 'react'
import { pages } from '../data/pages'

function currentIndex() {
  return Math.max(
    0,
    pages.findIndex((page) => page.id === location.hash.slice(1)),
  )
}
function goToPage(id) {
  location.hash = id
}
function step(delta) {
  const page = pages[currentIndex() + delta]
  if (page) goToPage(page.id)
}
export default function usePageNavigation() {
  const [index, setIndex] = useState(currentIndex)
  const start = useRef(null)
  const contentRef = useRef(null)
  useEffect(() => {
    let last = 0,
      total = 0,
      locked = false
    function wheel(e) {
      if (
        e.ctrlKey ||
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
        window.visualViewport?.scale > 1
      )
        return
      const area = contentRef.current
      const inside =
        e.deltaY > 0
          ? area.scrollTop + area.clientHeight < area.scrollHeight - 1
          : area.scrollTop > 1
      if (inside) {
        last = performance.now()
        total = e.deltaY
        locked = true
        return
      }
      e.preventDefault()
      const now = performance.now()
      if (now - last > 170 || total * e.deltaY < 0) {
        total = 0
        locked = false
      }
      last = now
      total += e.deltaY * (e.deltaMode ? 40 : 1)
      if (!locked && Math.abs(total) >= 28) {
        locked = true
        step(Math.sign(total))
      }
    }
    function key(e) {
      if (e.altKey || e.metaKey || e.ctrlKey) return
      const delta = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
        e.key
      ]
      if (delta) {
        e.preventDefault()
        step(delta)
      }
    }
    const update = () => setIndex(currentIndex())
    window.addEventListener('hashchange', update)
    window.addEventListener('wheel', wheel, { passive: false })
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('hashchange', update)
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('keydown', key)
    }
  }, [])
  function swipe(e) {
    if (!start.current || window.visualViewport?.scale > 1) return
    const end = e.changedTouches[0]
    const dx = start.current.clientX - end.clientX,
      dy = start.current.clientY - end.clientY
    const distance = Math.abs(dx) > Math.abs(dy) ? dx : dy
    if (
      Math.abs(dy) > Math.abs(dx) &&
      e.currentTarget.scrollHeight > e.currentTarget.clientHeight
    )
      return
    if (Math.abs(distance) > 48) step(Math.sign(distance))
  }

  return {
    index,
    page: pages[index],
    total: pages.length,
    goToPage,
    nextPage: () => step(1),
    prevPage: () => step(-1),
    contentProps: {
      ref: contentRef,
      onTouchStart: (e) => {
        start.current = e.touches.length === 1 ? e.touches[0] : null
      },
      onTouchEnd: swipe,
    },
  }
}
