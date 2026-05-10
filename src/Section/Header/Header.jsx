import NavBar from "../../components/NavBar/NavBar"
import SectionHeader from "../../components/SectionHeader/SectionHeader"
import styles from './Header.module.css'
function Header() {
  return (
    <div className={styles.DivBaseHeader}>
      <NavBar />
      <SectionHeader />
    </div>
  )
}

export default Header
