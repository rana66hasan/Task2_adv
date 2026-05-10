import styles from './CardAboutSection2.module.css'

function CardAboutSection2({ imgCard, title, text, isActive }) {
    return (
        <div className={styles.DivCardAbout}>
            <div className={`${styles.DivBaseBenefitCard}  ${isActive ? styles.active : ''}`}>
                <img src={imgCard} alt="imgCard" />
                <h4>{title}</h4>
                <p>{text}</p>
            </div>
        </div>
    )
}

export default CardAboutSection2
