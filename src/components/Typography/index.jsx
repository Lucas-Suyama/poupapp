import styles from './typography.module.css'


const TAG = {
  h1: "h1",
  h2: "h2",
  body1: "p",
};

export function Typography({ children, variant }) {

  const Component = TAG[variant] || "p"
  const variantClass = styles[variant] || styles.p

  return (
    <Component className={variantClass}>
      {children}
    </Component>
  )
}
