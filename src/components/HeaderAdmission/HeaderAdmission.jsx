import NavBar from '../NavBar/NavBar'
import PartHeader from '../PartHeader/PartHeader'
import styles from './HeaderAdmission.module.css'

function HeaderAdmission() {
    return (
        <div className={styles.DivHeaderAdmission}>
            <NavBar />
            <PartHeader
                iimage="/assets/imges/imgeTopHeader.png"
                titleButton="Admission"
                titlE="Join Our Family of Young Learners"
                Text="At Little Learners Academy, we welcome you to embark on an exciting educational 
                    journey for your child. Our admission process is designed to be transparent, straightforward,
                    and inclusive. Here's a step-by-step guide to joining our school"
            />
        </div>
    )
}

export default HeaderAdmission
