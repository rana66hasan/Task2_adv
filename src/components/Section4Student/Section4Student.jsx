import BenefitCard from '../BenefitCard/BenefitCard'
import TopPartSection from '../TopPartSection/TopPartSection'
import styles from './Section4Student.module.css'
function Section4Student() {

    let cardsDataStudentSection = [
        {
            imgCard: "/assets/imges/iconStudentSection41.png",
            title: "Counseling",
            text: "Professional counselors offer guidance and support to students, addressing their emotional and social well-being."
        },
        {
            imgCard: "/assets/imges/iconStudentSection42.png",
            title: "Learning Support",
            text: "Our educators provide additional assistance to students who may require extra support in their academic journey."
        },
        {
            imgCard: "/assets/imges/iconStudentSection43.png",
            title: "Parent-Teacher Collaboration",
            text: "We foster a strong partnership with parents to ensure seamless communication and mutual support in a child's development."
        }
    ]
    return (
        <div className={styles.DivSection4Student}>
            <TopPartSection
                textDiv="Our Achievements"
                textHead="Student Support"
                textP="At Little Learners Academy, we are committed to providing a supportive and nurturing 
                    environment that meets the unique needs of each student. Our student support services include"
            />
            <div className={styles.DivCardsStudentSection4}>
                {
                    cardsDataStudentSection?.map(
                        (value, i) => {
                            return (
                                <BenefitCard key={i}
                                    imgCard={value.imgCard}
                                    title={value.title}
                                    text={value.text}
                                />
                            )
                        }
                    )
                }
            </div>
        </div>
    )
}

export default Section4Student
