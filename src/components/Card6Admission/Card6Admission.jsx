import styles from './Card6Admission.module.css'

function Card6Admission({ number, HEadText, Textp }) {
    return (
        <div>
            <div className={styles.DivTopCardAdmission}>
                <div className={styles.numCardAdmission}>{number}</div>
                <div className={styles.DivEmptyCardAdmission}></div>
                <div className={styles.lineAdmissionCard}><div></div></div>
            </div>
            <div className={styles.DivCard6Admission}>
                <h3>{HEadText}</h3>
                <p>{Textp}</p>
            </div>
        </div>

    )
}

export default Card6Admission
