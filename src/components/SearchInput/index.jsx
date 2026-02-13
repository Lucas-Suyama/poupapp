import styles from './searchinput.module.css'

export function SearchInput(props) {
  return (
    <input className={styles.searchinput} {...props} type="text" placeholder="Busque por um projeto" />
  )
}