import TopPartSection from '../TopPartSection/TopPartSection'
import CardSection4Academics from '../CardSection4Academics/CardSection4Academics'
import styles from './Section4Academics.module.css'
import { useState } from "react"
function Section4Academics() {
    const [select, setSelect] = useState("All")

    let CardsAcademics = [
        {
            category: "Classrooms",
            img1Academics: "/assets/imges/imgHars11.png",
            img2Academics: "/assets/imges/imgHars12.png",
            img3Academics: "/assets/imges/imgHars13.png",
            img4Academics: "/assets/imges/imgHars14.png",
            textH4: "Classrooms",
            textDiv: "Our well-equipped classrooms are designed to provide a nurturing and stimulating learning environment. Each classroom is thoughtfully arranged to inspire creativity, curiosity, and engagement."
        },
        {
            category: "Library",
            img1Academics: "/assets/imges/imgHars21.png",
            img2Academics: "/assets/imges/imgHars22.png",
            img3Academics: "/assets/imges/imgHars23.png",
            img4Academics: "/assets/imges/imgHars24.png",
            textH4: "Library",
            textDiv: "Our expansive library is a treasure trove of books, fostering a love for reading and supporting students' literacy development."
        },
        {
            category: "Science Lab",
            img1Academics: "/assets/imges/imgHars31.png",
            img2Academics: "/assets/imges/imgHars32.png",
            img3Academics: "/assets/imges/imgHars33.png",
            img4Academics: "/assets/imges/imgHars34.png",
            textH4: "Science Lab",
            textDiv: "Our hands-on science lab allows students to conduct experiments and explore scientific concepts in a fun and interactive way."
        },
        {
            category: "Computer Lab",
            img1Academics: "/assets/imges/imgHars41.png",
            img2Academics: "/assets/imges/imgHars42.png",
            img3Academics: "/assets/imges/imgHars43.png",
            img4Academics: "/assets/imges/imgHars44.png",
            textH4: "Computer Lab",
            textDiv: "Equipped with age-appropriate technology, the computer lab enhances students' digital literacy and computational skills"
        },
        {
            category: "Garden and Nature Area",
            img1Academics: "/assets/imges/imfGard51.png",
            img2Academics: "/assets/imges/imfGard52.png",
            img3Academics: "/assets/imges/imfGard53.png",
            img4Academics: "/assets/imges/imfGard54.png",
            textH4: "Garden and Nature Area",
            textDiv: "Our garden and nature area offer an opportunity for children to connect with nature and learn about plants and the environment."
        }
    ]
    const Taps = ["All", "Classrooms", "Library", "Science Lab", "Computer Lab", "Garden and Nature Area"]
    const filter = select === "All" ? CardsAcademics : CardsAcademics.filter((c) => c.category === select)
    return (
        <div className={styles.DivSection4AcademicsBase}>
            <TopPartSection
                textDiv="Our Gallery"
                textHead="Our Rooms Gallery"
                textP="Step into our Gallery and immerse yourself in 
                    a visual journey of cherished moments and unforgettable experiences at our kindergarten school."
            />
            <div className={styles.AllCardsDiv}>
                <div className={styles.DivBaseScroll}>
                    <div className={styles.DivsTapsAcademics}>
                        {Taps.map((Y) => (
                            <button
                                key={Y}
                                className={`${styles.tabCardsAcademics} ${select === Y ? styles.activeTab : ""}`}
                                onClick={() => setSelect(Y)}>
                                {Y}
                            </button>
                        ))}
                    </div>
                </div>
                <div className={styles.AllCardsDiv2}>
                    {filter.map((card, index) => (
                        <CardSection4Academics key={index} {...card} />
                    ))}
                </div>
            </div>
        </div >
    )
}

export default Section4Academics
