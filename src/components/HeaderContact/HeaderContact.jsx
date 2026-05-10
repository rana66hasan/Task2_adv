import styles from './HeaderContact.module.css'
import NavBar from "../../components/NavBar/NavBar"
import PartHeader from '../PartHeader/PartHeader'

function HeaderContact() {
    return (
        <div className={styles.DivHeaderContact}>
            <NavBar />
            <PartHeader
                iimage="/assets/imges/imgeTopHeader.png"
                titleButton="Contact Us"
                titlE="Feel Free To Connect With Us"
                Text="We value open communication and are eager to assist you with any inquiries. Feel free to reach out to us through any of the following contact methods"
                isDisplay={true}
            />
        </div>
    )
}

export default HeaderContact
