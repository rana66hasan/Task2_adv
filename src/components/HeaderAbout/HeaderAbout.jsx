import NavBar from "../NavBar/NavBar"
import PartHeader from "../PartHeader/PartHeader"
import styles from './HeaderAbout.module.css'
function HeaderAbout() {
    return (
        <div className={styles.DivHeaderAbout}>
            <NavBar />
            <PartHeader 
                iimage="/assets/imges/imgeTopHeader.png"
                titleButton="Overview"
                titlE="Welcome to Little Learners Academy"
                Text="A leading kinder garden school dedicated to providing a nurturing and stimulating environment for young learners. With a commitment to excellence in early education, we believe in shaping curious minds and building a strong foundation for a lifelong love of learning. Our holistic approach fosters intellectual, social
                , emotional, and physical development, ensuring that each child reaches their full potential."
            />
        </div>
    )
}

export default HeaderAbout
