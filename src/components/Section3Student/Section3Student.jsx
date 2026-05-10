import TopPartSection from '../TopPartSection/TopPartSection'
import styles from './Section3Student.module.css'
import CaedSection5Academics from '../CaedSection5Academics/CaedSection5Academics'

function Section3Student() {
    let cardData3Academics = [
        {
            imgeac: "/assets/imges/StudentImgCard1.png",
            headText: "Annual Sports Day",
            pText: "A day filled with friendly competition, team spirit, and sportsmanship."
        },
        {
            imgeac: "/assets/imges/StudentImgCard2.png",
            headText: "Cultural Festivals",
            pText: "Celebrations of diverse cultural festivals, promoting cultural exchange and appreciation."
        },
        {
            imgeac: "/assets/imges/StudentImgCard3.png",
            headText: "Art Exhibitions",
            pText: "Showcasing our students' artistic talents through exhibitions and displays."
        },
        {
            imgeac: "/assets/imges/StudentImgCard4.png",
            headText: "Science Fair",
            pText: "Cultivating an understanding of diverse cultures and communities."
        },
        {
            imgeac: "/assets/imges/StudentImgCard5.png",
            headText: "International Day",
            pText: "A vibrant celebration of our diverse community, embracing cultures from around the world."
        },
        {
            imgeac: "/assets/imges/StudentImgCard6.png",
            headText: "Graduation Ceremony",
            pText: "A significant milestone as our Kindergarten students prepare to embark on their academic journey."
        },
    ]

    return (
        <div className={styles.DivSection3Student}>
            <TopPartSection
                textDiv="Our Features"
                textHead="Events & Celebrations"
                textP="At Little Learners Academy, we celebrate every milestone and create cherished 
                    memories for our students. Throughout the year, we host a variety of events and celebrations that
                    bring the entire school community together. Some of our memorable events include"
            />
            <div className={styles.Div2Section3Student}>
                {
                    cardData3Academics?.map(
                        (value, i) => {
                            return (
                                <CaedSection5Academics
                                    key={i}
                                    imgeac={value.imgeac}
                                    headText={value.headText}
                                    pText={value.pText}
                                    isExiste={true}
                                />
                            )
                        }
                    )
                }
            </div>
        </div>
    )
}

export default Section3Student
