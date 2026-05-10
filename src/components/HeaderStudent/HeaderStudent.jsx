import NavBar from '../NavBar/NavBar'
import PartHeader from '../PartHeader/PartHeader'
import styles from './HeaderStudent.module.css'

function HeaderStudent() {
    return (
        <div className={styles.DivHeaderStudent}>
            <NavBar />
            <PartHeader
                iimage="/assets/imges/imgeTopHeader.png"
                titleButton="Enriching Student Life"
                titlE="Embracing Learning with Discovery and Joy"
                Text="Welcome to our Student Life page, where the magic of childhood comes 
                alive through the enriching experiences and adventures that our students embark on each 
                day. At our kindergarten school, we believe that learning goes beyond textbooks, and we strive 
                to create a holistic and engaging environment that nurtures every aspect of a child's development."
            />
        </div>
    )
}

export default HeaderStudent
