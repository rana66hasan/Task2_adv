import styles from './SectionHeader.module.css'

function SectionHeader() {
  return (
    <div className={styles.DivBaseHero}>
      <div className={styles.DivHeroImg}>
        <img src="/assets/imges/imageHero.png" alt="imageHero" className={styles.imge1} />
      </div>
      <div className={styles.DivRightHero}>
        <div className={styles.DivHero1}>
          <p className={styles.DivHeroP}>Welcome to Little Learners Academy</p>
          <h1>Where Young Minds Blossom and <span>Dreams Take Flight.</span> </h1>
          <p className={styles.DivHeroP2}>Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime.
            Join us as we embark on an exciting educational journey together!</p>
        </div>
        <div className={styles.DivHero2}>
          <div>
            <span>+7000</span>
            Students Passed Out
          </div>
          <div className={styles.lineDiv}></div>
          <div>
            <span>+37</span>
            Awards & Recognitions
          </div>
          <div  className={styles.lineDiv}></div>
          <div>
            <span>+15</span>
            Experience Educators
          </div>
        </div>
      </div>
    </div>
  )
}

export default SectionHeader
