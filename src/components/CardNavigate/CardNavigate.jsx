import styles from './CardNavigate.module.css'

function CardNavigate({tilteCard,textP}) {
    return (
        <div className={styles.DivBaseCardNavigate}>
            <h3>{tilteCard}</h3>
            <div className={styles.DivSubCardNavigate}>
                <div className={styles.DivSub2CardNavigate }><div></div></div>
                <div className={styles.DivSub2CardNavigate}><div></div></div>
                <div className={styles.DivSub2CardNavigate}><div></div></div>
                <div className={styles.DivSub2CardNavigate}><div></div></div>
                <div className={styles.DivSub2CardNavigate}><div></div></div>
                <div className={styles.DivSub2CardNavigate}><div></div></div>
            </div>
            <p>{textP}</p>
            <button>Learn More<img src="/assets/imges/iconNavigate.png" alt="iconNavigate"/></button>
        </div>
    )
}

export default CardNavigate
