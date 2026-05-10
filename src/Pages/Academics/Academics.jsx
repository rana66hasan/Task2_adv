import HeaderAcademics from "../../components/HeaderAcademics/HeaderAcademics"
import Section2Academics from "../../components/Section2Academics/Section2Academics"
import Section3Academics from "../../components/Section3Academics/Section3Academics"
import Section4Academics from "../../components/Section4Academics/Section4Academics"
import Footer from "../../Section/Footer/Footer"
import styles from './Academics.module.css'

function Academics() {
  return (
    <div className={styles.DivAcademicsBase}>
      <HeaderAcademics />
      <Section2Academics/>
      <Section3Academics/>
      <Section4Academics/>
      <Footer/>
    </div>
  )
}

export default Academics
