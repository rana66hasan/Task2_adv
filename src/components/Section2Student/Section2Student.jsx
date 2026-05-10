import BenefitCard from '../BenefitCard/BenefitCard'
import TopPartSection from '../TopPartSection/TopPartSection'
import styles from './Section2Student.module.css'

function Section2Student() {

    let cardsDataStudent = [
        {
            imgCard: "/assets/imges/imgCardStudent1.png",
            title: "Sports and Athletics",
            text: "Students can participate in various sports, from soccer and basketball to gymnastics and yoga. Sports help promote teamwork, physical fitness, and a sense of discipline."
        },
        {
            imgCard: "/assets/imges/imgCardStudent2.png",
            title: "Art and Creativity",
            text: "Our art classes and creative workshops provide a platform for students to express their creativity through painting, drawing, and other artistic forms."
        },
        {
            imgCard: "/assets/imges/imgCardStudent3.png",
            title: "Music and Performing Arts",
            text: "Students can discover their musical talents through singing, playing musical instruments, and participating in drama and theater performances."
        },
        {
            imgCard: "/assets/imges/imgCardStudent4.png",
            title: "Language Clubs",
            text: "Language clubs offer an opportunity for students to immerse themselves in different languages and cultures, fostering global awareness."
        },
        {
            imgCard: "/assets/imges/imgCardStudent5.png",
            title: "Science Club",
            text: "The science club allows young scientists to explore the wonders of science through fun experiments and hands-on learning."
        },
        {
            imgCard: "/assets/imges/imgCardStudent6.png",
            title: "Cooking and Culinary Arts",
            text: "Cooking classes introduce students to the joys of preparing and tasting delicious and healthy meals."
        }
    ]

    return (
        <div className={styles.DivSection2Student}>
            <TopPartSection
                textDiv="Our Features"
                textHead="Extracurricular Activities"
                textP="At Little Learners Academy, we believe in nurturing well-rounded individuals.
                    Our extracurricular activities offer a diverse range of experiences that complement our
                    academic curriculum and encourage students to explore their interests and passions. We offer 
                    a wide array of extracurricular activities, including"
            />
            <div className={styles.DivCardsStudent}>
                {
                    cardsDataStudent?.map(
                        (value ,i) => {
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

export default Section2Student
