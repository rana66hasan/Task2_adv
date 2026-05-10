import { useState } from 'react'
import TopPartSection from '../TopPartSection/TopPartSection'
import styles from './Section3Header.module.css'
import CardAboutSection2 from '../CardAboutSection2/CardAboutSection2'

function Section3Header() {
  let cardsDataAbout = [
    {
      imgCard: "/assets/imges/iconAbout1.png",
      title: "Outstanding Early Childhood Education Awar",
      text: "Presented by the National Association for the Education of Young Children (NAEYC) in recognition of Little Learners Academy's commitment to delivering exceptional early childhood education and fostering a nurturing learning environment."
    },
    {
      imgCard: "/assets/imges/iconAbout2.png",
      title: "Innovative STEAM Education Award",
      text: "Awarded by the Education Excellence Association for our pioneering efforts in introducing innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that ignite creativity and critical thinking in young learners."
    },
    {
      imgCard: "/assets/imges/iconAbout3.png",
      title: "Environmental Stewardship Award",
      text: "Received from the Green Earth Society for our dedication to environmental education, sustainable practices, and fostering a love for nature in our students."
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + cardsDataAbout.length) % cardsDataAbout.length)
  }
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % cardsDataAbout.length)
  }

  return (
    <div className={styles.DivSection3Header}>
      <TopPartSection
        textDiv="Our Achievements"
        textHead="Our Awards and Recognitions"
        textP="Little Learners Academy takes pride in our commitment to delivering high-quality 
                education and outstanding student experiences. We are honored to have received various awards 
                and recognitions for our dedication to early childhood education. These accolades reflect our team's 
                relentless efforts in creating an exceptional learning environment for our students."
      />


      <div className={styles.DivBottomAbout}>
        <div className={styles.Div2About}>
          {
            cardsDataAbout?.map(
              (value, i) => {
                return (
                  <CardAboutSection2
                    key={i}
                    imgCard={value.imgCard}
                    title={value.title}
                    text={value.text}
                    isActive={i === currentIndex}
                  />
                )
              }
            )
          }
        </div>
        <div className={styles.DivBotomAbout}>
          <div className={styles.textSmallAbout}>8 More Awards</div>
          <div>
            <button className={styles.hiddenButton} onClick={prevSlide}><img src="/assets/imges/arrow1.png" alt="prev" /></button>
            <button className={styles.hiddenButton} onClick={nextSlide}><img src="/assets/imges/arrow2.png" alt="next" /></button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Section3Header
