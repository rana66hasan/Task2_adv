import HeaderStudent from "../../components/HeaderStudent/HeaderStudent"
import Section2Student from "../../components/Section2Student/Section2Student"
import Section3Student from "../../components/Section3Student/Section3Student"
import Section4Student from "../../components/Section4Student/Section4Student"
import Footer from "../../Section/Footer/Footer"
import styles from './Student.module.css'

function Student() {
  return (
    <div className={styles.DivStudentPage}>
      <HeaderStudent/>
      <Section2Student/>
      <Section3Student/>
      <Section4Student/>
      <Footer/>
    </div>
  )
}

export default Student
