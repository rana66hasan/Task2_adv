import NavBar from '../NavBar/NavBar'
import PartHeader from '../PartHeader/PartHeader'
import styles from './HeaderAcademics.module.css'
function HeaderAcademics() {
    return (
        <div className={styles.DivBaseHeaderAcademics}>
            <NavBar />
            <PartHeader
                iimage="/assets/imges/imgeTopHeader.png"
                titleButton="Academics"
                titlE="Nurturing Young Minds for Success"
                Text="Welcome to our Academics page, where we take pride in providing a comprehensive and
                    stimulating educational experience for your child. Our kindergarten school's academic program 
                    is thoughtfully designed to foster a love for learning while building a strong foundation of essential
                    skills and knowledge. From language arts and mathematics to science and social studies,
                    our curriculum is carefully crafted to spark curiosity and encourage active exploration."
            />
        </div>
    )
}

export default HeaderAcademics
