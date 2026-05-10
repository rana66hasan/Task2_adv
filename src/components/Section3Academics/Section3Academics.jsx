import CaedSection5Academics from '../CaedSection5Academics/CaedSection5Academics'
import TopPartSection from '../TopPartSection/TopPartSection'
import styles from './Section3Academics.module.css'

function Section3Academics() {
    let cardData3Academics = [
        {
            imgeac: "/assets/imges/ImageAcademics1.png",
            headText: "Language Arts",
            pText: "Reading, writing, storytelling, and communication skills."
        },
        {
            imgeac: "/assets/imges/ImageAcademics2.png",
            headText: "Mathematics",
            pText: "Number sense, basic operations, problem-solving, and logic."
        },
        {
            imgeac: "/assets/imges/ImageAcademics3.png",
            headText: "Science",
            pText: "Exploring the natural world through hands-on experiments and investigations."
        },
        {
            imgeac: "/assets/imges/ImageAcademics4.png",
            headText: "Social Studies",
            pText: "Cultivating an understanding of diverse cultures and communities."
        },
        {
            imgeac: "/assets/imges/ImageAcademics5.png",
            headText: "Arts and Crafts",
            pText: "Encouraging creativity through various art forms and crafts."
        },
        {
            imgeac: "/assets/imges/ImageAcademics6.png",
            headText: "Physical Education",
            pText: "Promoting physical fitness, coordination, and teamwork."
        },
    ]

    return (
        <div className={styles.DivBaseSection3Academics}>
            <TopPartSection
                textDiv="Our Features"
                textHead="What Students Learn"
                textP="At Little Learners Academy, we strive to cultivate a love for learning and equip children
                    with essential skills for their future success. Our academic programs cover a wide range of subjects,
                    allowing students to develop a strong foundation and discover their interests. Some key areas of learning include"
            />
            <div className={styles.Div2Section3Academics}>
                {
                    cardData3Academics?.map(
                        (value, i) => {
                            return (
                                <CaedSection5Academics key={i}
                                    imgeac={value.imgeac}
                                    headText={value.headText}
                                    pText={value.pText}
                                    isExiste={false}
                                />
                            )
                        }
                    )
                }
            </div>
        </div>
    )
}

export default Section3Academics
