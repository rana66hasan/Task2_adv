import BenefitCard from '../BenefitCard/BenefitCard'
import TopPartSection from '../TopPartSection/TopPartSection'
import styles from './Section2Academics.module.css'

function Section2Academics() {
    let cardsDataAcademics = [
        {
            imgCard: "/assets/imges/imgAcademicsCars1.png",
            title: "Thematic Learning",
            text: " Our curriculum is centered around engaging themes that capture children's imaginations. Each theme integrates multiple subjects, making learning enjoyable and relevant."
        },
        {
            imgCard: "/assets/imges/imgAcademicsCars2.png",
            title: "STEAM Education",
            text: "We offer innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that promote hands-on exploration, critical thinking, and problem-solving skills."
        },
        {
            imgCard: "/assets/imges/imgAcademicsCars3.png",
            title: "Language Immersion",
            text: "Through language immersion programs, children have the opportunity to learn a second language, enhancing cognitive development and global awareness."
        },
        {
            imgCard: "/assets/imges/imgAcademicsCars4.png",
            title: "Art and Creativity",
            text: "Art is celebrated at Little Learners Academy Our art -focused activities encourage sel f -expression, creativity, and the appreciation of various art forms."
        },
        {
            imgCard: "/assets/imges/imgAcademicsCars5.png",
            title: "Outdoor Education",
            text: "Our expansive outdoor learning spaces provide a stimulating environment for children to explore nature, fostering a connection with the environment."
        },
        {
            imgCard: "/assets/imges/imgAcademicsCars6.png",
            title: "Play-Based Learning",
            text: "Play is an integral part of early childhood education. Our play-based approach enhances social skills, emotional development, and imaginative thinking."
        }
    ]
    return (
        <div className={styles.DivBaseSection2Academics}>
            <TopPartSection
                textDiv="Our Features"
                textHead="Our Special Features"
                textP="Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts
                    a lifetime. Join us as we embark on an exciting educational journey together!"
            />
            <div className={styles.Div2AcademicsCards}>
                {
                    cardsDataAcademics?.map(
                        (value, i) => {
                            return(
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

export default Section2Academics
