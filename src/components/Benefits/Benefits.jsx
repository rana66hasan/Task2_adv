import BenefitCard from "../BenefitCard/BenefitCard"
import TopPartSection from "../TopPartSection/TopPartSection"
import styles from './Benefits.module.css'



function Benefits() {
    let cardsData = [
        {
            imgCard: "/assets/imges/iconCard1.png",
            title: "Holistic Learning Approach",
            text: "Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education."
        },
        {
            imgCard: "/assets/imges/iconCard2.png",
            title: "Experienced Educators",
            text: "Our passionate and qualified teachers create a supportive and stimulating learning environment."
        },
        {
            imgCard: "/assets/imges/iconCard3.png",
            title: "Nurturing Environment",
            text: "We prioritize safety and provide a warm and caring atmosphere for every child."
        },
        {
            imgCard: "/assets/imges/iconCard4.png",
            title: "Play-Based Learning",
            text: "We believe in the power of play to foster creativity, problem-solving skills, and imagination."
        },
        {
            imgCard: "/assets/imges/iconCard5.png",
            title: "Individualized Attention",
            text: "Our small class sizes enable personalized attention, catering to each child's unique needs."
        },
        {
            imgCard: "/assets/imges/iconCard6.png",
            title: "Parent Involvement",
            text: "We foster a strong parent-school partnership to ensure seamless communication and collaboration. "
        }
    ]
    return (
        <div className={styles.DivBaseBenefits}>
            <TopPartSection
                textDiv="Children Deserve Bright Future"
                textHead="Our Benefits"
                textP="With a dedicated team of experienced educators, state-of-the-art facilities,
                    and a comprehensive curriculum, we aim to lay a strong foundation for your child's future."
            />
            <div className={styles.DivCardBenefits}>
                {
                    cardsData?.map(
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

export default Benefits
