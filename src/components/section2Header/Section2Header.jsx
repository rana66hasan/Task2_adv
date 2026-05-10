import TopPartSection from '../TopPartSection/TopPartSection'
import styles from './section2Header.module.css'

function Section2Header() {
    return (
        <div className={styles.divSection2Header}>
            <TopPartSection
                textDiv="Mission & Visions"
                textHead="Our Mission & Visions"
                textP="We are here to provide a nurturing and inclusive environment where young minds 
                can thrive, fostering a love for learning and personal growth."
            />
            <div className={styles.DivSection2}>
                <div className={styles.DivSection2Div}>
                    <div>
                        <h3>Mission</h3>
                        <img src="/assets/imges/section2Aboutimg1.png" alt="img1"/>
                    </div>
                    <p>At Little Learners Academy, our mission is to inspire a passion for learning and empower young minds to become
                        confident, compassionate, and creative individuals. We strive to create a safe and inclusive space where children thrive academically, socially,
                        and emotionally, setting the stage for a successful educational journey.
                    </p>
                </div>
                <div className={styles.DivSection2Div}>
                    <div>
                        <h3>Vision</h3>
                        <img src="/assets/imges/section2Aboutimg2.png" alt="img2" />
                    </div>
                    <p>Our vision is to be a beacon of educational excellence, where children are encouraged to explore, discover,
                        and express their unique talents. We aim to foster a generation of lifelong learners equipped with critical
                        thinking, empathy, and a deep appreciation for diversity.
                    </p>
                </div>

            </div>
        </div>
    )
}

export default Section2Header
