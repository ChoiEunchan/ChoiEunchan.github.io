import { useId, useRef, useState, useLayoutEffect } from 'react'
import { createPortal } from 'react-dom'
import { SiRos } from 'react-icons/si'
import { FaLinux } from 'react-icons/fa'
import { projects } from '../../data/projects'
import { primarySkills } from '../../data/skills'
import styles from './SkillIcon.module.css'

const embeddedIcons = { ROS2: SiRos, Linux: FaLinux }

export default function SkillIcon({ name, icons }) {
  const [open, setOpen] = useState(false)
  const button = useRef(null)
  const tooltip = useRef(null)
  const id = useId()
  const Icon = embeddedIcons[name]
  const matches = projects.filter((project) => project.skills?.includes(name))

  useLayoutEffect(() => {
    if (!open) return
    const box = tooltip.current
    const rect = button.current.getBoundingClientRect()
    const left = rect.left + (rect.width - box.offsetWidth) / 2
    box.style.left =
      Math.max(8, Math.min(left, window.innerWidth - box.offsetWidth - 8)) +
      'px'
    const above = rect.top - box.offsetHeight - 10
    box.style.top = (above >= 8 ? above : rect.bottom + 10) + 'px'
    const close = () => setOpen(false)
    window.addEventListener('scroll', close, true)
    window.addEventListener('resize', close)
    return () => {
      window.removeEventListener('scroll', close, true)
      window.removeEventListener('resize', close)
    }
  }, [open])

  return (
    <li className={styles.icon}>
      <button
        type="button"
        ref={button}
        className={primarySkills.has(name) ? styles.primary : undefined}
        aria-describedby={open ? id : undefined}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') setOpen(true)
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') setOpen(false)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false)
        }}
      >
        <span className={styles.logo}>
          {Icon ? (
            <Icon aria-hidden="true" />
          ) : (
            icons.map((id) => (
              <img key={id} src={'./assets/icons/icon-' + id + '.png'} alt="" />
            ))
          )}
        </span>
        {name}
      </button>
      {open &&
        createPortal(
          <div role="tooltip" id={id} ref={tooltip} className={styles.tooltip}>
            <strong>{name}</strong>
            {matches.length
              ? matches.map((project) => (
                  <div key={project.id}>{project.name}</div>
                ))
              : '등록된 프로젝트 없음'}
          </div>,
          document.body,
        )}
    </li>
  )
}
