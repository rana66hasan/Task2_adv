import styles from './CardSection5About.module.css'

function CardSection5About({img1 , nameImage , titleName , textName}) {
    return (
        <div className={styles.DivBaseCard5About}>
            <div className={styles.Div1BaseAbout}>
                <div className={styles.Div11BaseAbout}>
                    <img src={img1}/>
                    <p>{nameImage}</p>
                </div>
                <img src="/assets/imges/ButtonAbout.png" alt="imgCard"/>
            </div>
            <div className={styles.Div2BaseAbout}>
                <h4>{titleName}</h4>
                <p>{textName}</p>
            </div>
        </div>
    )
}

export default CardSection5About
