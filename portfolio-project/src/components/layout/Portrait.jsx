import { profile } from '../../data/profile'
import styles from './Portrait.module.css'

export default function Portrait({ page }) {
  return (
    <img
      data-portrait=""
      className={styles[page]}
      src={profile.portrait}
      alt={profile.name + ' 증명사진'}
      width="840"
      height="1120"
    />
  )
}
