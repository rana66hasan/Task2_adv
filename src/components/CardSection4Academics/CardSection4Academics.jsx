import styles from './CardSection4Academics.module.css'
import { useState, useEffect } from "react"

function CardSection4Academics({ img1Academics, img2Academics, img3Academics, img4Academics, textH4, textDiv }) {
    const imges = [img1Academics, img2Academics, img3Academics, img4Academics]
    const [updated, setUpdated] = useState(0)
    useEffect(
        () => { setUpdated(0) },
        [img1Academics, img2Academics, img3Academics, img4Academics]
    )
    const next = (e) => {
        e?.stopPropagation();
        setUpdated((y) => (y + 1) % imges.length);
    };
    const prev = (e) => {
        e?.stopPropagation();
        setUpdated((y) => (y - 1 + imges.length) % imges.length);
    };
    const [small, isSmall] = useState(window.innerWidth <= 1100)
    useEffect(() => {
        const handleResize = () => isSmall(window.innerWidth <= 1100);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    return (
        <div className={styles.DivCardSection4Academics}>
            <div className={styles.Div1CardHard}>
                {!small ? (
                    <>
                        <img src={img1Academics} alt="imgHard1" />
                        <img src={img2Academics} alt="imgHard2" />
                        <img src={img3Academics} alt="imgHard3" />
                        <img src={img4Academics} alt="imgHard4" />
                    </>) : (<img src={imges[updated]} />)
                }
            </div>
            <div className={styles.Div2CardHard}>
                <div className={styles.Div2CardHard2}>
                    <h3>{textH4}</h3>
                    <div className={styles.Div2CardHard3}>
                        <button onClick={prev}><img src="/assets/imges/arrow1.png" alt="arrow1" /></button>
                        <button onClick={next}><img src="/assets/imges/arrow2.png" alt="arrow2" /></button>
                    </div>
                </div>
                <p>{textDiv}</p>
            </div>
        </div>
    )
}

export default CardSection4Academics
