import { IconSearch } from '../Icons'
import styles from './searchinput.module.css'

export function SearchInput(props) {
  return (
    <div className={styles.container}>
      <IconSearch />
      <input className={styles.input} {...props} />
    </div>
  )
}