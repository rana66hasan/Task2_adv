import styles from './CaedSection5Academics.module.css'

function CaedSection5Academics({ imgeac, headText, pText, isExiste }) {
    return (
        <div className={isExiste ? styles.DivCardAcademics2 : styles.DivCardAcademics}>
            <div className={styles.Dic2AcademicsCard}>
                <div></div>
                <img src={imgeac} />
            </div>
            <h4>{headText}</h4>
            <p>{pText}</p>
        </div>
    )
}

export default CaedSection5Academics
