import HeaderAdmission from '../../components/HeaderAdmission/HeaderAdmission'
import Section2Admission from '../../components/Section2Admission/Section2Admission'
import Section3Admission from '../../components/Section3Admission/Section3Admission'
import Footer from '../../Section/Footer/Footer'
import styles from './Admissions.module.css'

function Admissions() {
  return (
    <div className={styles.DivBaseAdmissions}>
      <HeaderAdmission/>
      <Section2Admission/>
      <Section3Admission/>
      <Footer/>
    </div>
  )
}

export default Admissions
