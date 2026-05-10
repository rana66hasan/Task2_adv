import styles from './CardTestimonials.module.css'

function CardTestimonials({ image, title1, text1, isActive }) {

    return (
        <div className={`${styles.DivBaseCardTest}  ${isActive ? styles.active : ''}`}>
            <img src={image} alt="imageProfile" />
            <p className={styles.DivCardTestP1}>{title1}</p>
            <div className={styles.DivSubCardTest}>
                <img src="/assets/imges/Shape.png" />
                <img src="/assets/imges/Shape.png" />
                <img src="/assets/imges/Shape.png" />
                <img src="/assets/imges/Shape.png" />
                <img src="/assets/imges/Shape.png" />
            </div>
            <p className={styles.DivCardTestP2}>{text1}</p>
        </div>
    )
}

export default CardTestimonials
