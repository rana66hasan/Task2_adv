import HeaderContact from "../../components/HeaderContact/HeaderContact"
import Section2Contact from "../../components/Section2Contact/Section2Contact"
import Footer from "../../Section/Footer/Footer"
import styles from './Contact.module.css'

function Contact() {
  return (
    <div className={styles.ContactDivBase}>
      <HeaderContact />
      <Section2Contact />
      <Footer />
    </div>
  )
}

export default Contact
