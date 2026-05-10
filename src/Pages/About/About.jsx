import HeaderAbout from "../../components/HeaderAbout/HeaderAbout"
import Section2Header from "../../components/section2Header/section2Header"
import Section3Header from "../../components/Section3Header/Section3Header"
import Section4Header from "../../components/Section4Header/Section4Header"
import Section5About from "../../components/Section5About/Section5About"
import Footer from "../../Section/Footer/Footer"
import styles from './About.module.css'
function About() {
  return (
    <div className={styles.DivAboutBase}>
      <HeaderAbout/>
      <Section2Header/>
      <Section3Header/>
      <Section4Header/>
      <Section5About/>
      <Footer/>
    </div>
  )
}

export default About
