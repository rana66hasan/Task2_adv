import styles from './BenefitCard.module.css'

function BenefitCard({ imgCard, title, text , isActive}) {
    return (
        <div className={`${styles.DivBaseBenefitCard}  ${isActive ? styles.active : ''}`}>
            <img src={imgCard} alt="imgCard" />
            <h4>{title}</h4>
            <p>{text}</p>
        </div>
    )
}

export default BenefitCard
