import { useState } from 'react'
import CardTestimonials from '../CardTestimonials/CardTestimonials'
import TopPartSection from '../TopPartSection/TopPartSection'
import styles from './Testimonials.module.css'

function Testimonials() {
        let DataCard = [
        {
            image: "/assets/imges/Profile1.png",
            title1: "Jennifer B",
            text1: "Little Learners Academy has been a second home for my child. The caring staff and engaging programs have made her excited to go to school every day!"
        },
        {
            image: "/assets/imges/Profile2.png",
            title1: "David K",
            text1: "Choosing Little Learners Academy for my daughter was the best decision. She has thrived in their nurturing and stimulating environment."
        },
        {
            image: "/assets/imges/Profile3.png",
            title1: "Emily L",
            text1: "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers."
        }
    ]

    const [currentIndex, setCurrentIndex] = useState(0)
    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + DataCard.length) % DataCard.length)
    }
    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % DataCard.length)
    }
    return (
        <div className={styles.DivBaseTestmonials}>
            <TopPartSection
                textDiv="Their Happy Words 🤗"
                textHead="Our Testimonials"
                textP="Our testimonials are heartfelt reflections of the nurturing environment we provide,
                    where children flourish both academically and emotionally."
            />
            <div className={styles.Div2Testimonials}>
                <button className={styles.hiddenButton} onClick={prevSlide}><img src="/assets/imges/arrow1.png" alt="prev" /></button>
                {
                    DataCard?.map(
                        (value1, i) => {
                            return (
                                <CardTestimonials key={i}
                                    image={value1.image}
                                    title1={value1.title1}
                                    text1={value1.text1}
                                    isActive={i === currentIndex} />
                            )
                        }
                    )
                }
                <button className={styles.hiddenButton} onClick={nextSlide}><img src="/assets/imges/arrow2.png" alt="next" /></button>
                <div className={styles.arrowsHidden}>
                    <button onClick={prevSlide}><img src="/assets/imges/arrow1.png" alt="prev" /></button>
                    <button onClick={nextSlide}><img src="/assets/imges/arrow2.png" alt="next" /></button>
                </div>
            </div>
        </div>
    )
}

export default Testimonials
