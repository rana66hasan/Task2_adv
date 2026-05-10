import CardSection5About from '../CardSection5About/CardSection5About'
import TopPartSection from '../TopPartSection/TopPartSection'
import styles from './Section5About.module.css'

function Section5About() {

    let cardsDataAbout = [
        {
            img1: "/assets/imges/CardImg1About.png",
            nameImage: "Ms. Sarah Anderson",
            titleName: "Qualification:Bachelor's Degree in Early Childhood Education",
            textName: "Ms. Sarah is a passionate educator with over 10 years of experience in guiding young minds. Her warm and nurturing approach creates a welcoming classroom environment where children feel comfortable to explore and learn."
        },
        {
            img1: "/assets/imges/CardImg2About.png",
            nameImage: "Mr. David Roberts",
            titleName: "Qualification: Master's Degree in Elementary Education",
            textName: "With a strong background in elementary education, Mr. David brings a creative and interactive teaching style to his classroom. His enthusiasm for learning inspires students to ask questions and think critically."
        },
        {
            img1: "/assets/imges/CardImg3About.png",
            nameImage: "Ms. Emily Hernandez",
            titleName: "Qualification: Diploma in Child Psychology",
            textName: "Ms. Emily's expertise in child psychology enables her to understand each child's unique needs and provide individualized support. Her caring nature fosters a strong sense of belonging and confidence in her students."
        },
        {
            img1: "/assets/imges/CardImg4About.png",
            nameImage: "Mr. Michael Turner",
            titleName: "Qualification: Bachelor's Degree in Physical Education",
            textName: "Mr. Michael's passion for physical fitness and sports shines through in his energetic classes. He encourages students to stay active, promoting teamwork and a healthy lifestyle."
        },
        {
            img1: "/assets/imges/CardImg5About.png",
            nameImage: "Ms. Jessica Lee",
            titleName: "Qualification: Master's Degree in Special Education",
            textName: "Ms. Jessica's specialization in special education allows her to create an inclusive and supportive learning environment for all students. She is dedicated to helping every child reach their full potential."
        },
        {
            img1: "/assets/imges/CardImg6About.png",
            nameImage: "Mr. William Parker",
            titleName: "Qualification: Bachelor's Degree in Fine Arts",
            textName: "Mr. William's background in fine arts brings creativity and imagination to his classroom. Through art projects and activities, he nurtures the artistic expression and self-confidence of his students."
        }
    ]
    return (
        <div className={styles.DivSection5AboutBase}>
            <TopPartSection
                textDiv="Our Teachers With Experties"
                textHead="Our Team Members"
                textP="At Little Learners Academy, our teaching team is the heart of our educational journey.
                We take great pride in employing highly qualified and passionate educators who possess a deep understanding of early childhood development. Our teachers create a warm and engaging atmosphere,
                encouraging curiosity, instilling confidence, and fostering a love for learning."
            />
            <div className={styles.AboutSumCards}>
                {
                    cardsDataAbout?.map(
                        (valuEE, index) => {
                            return (
                                <CardSection5About
                                    key={index}
                                    img1={valuEE.img1}
                                    nameImage={valuEE.nameImage}
                                    titleName={valuEE.titleName}
                                    textName={valuEE.textName}
                                />
                            )
                        }
                    )
                }
            </div>
        </div>
    )
}

export default Section5About
