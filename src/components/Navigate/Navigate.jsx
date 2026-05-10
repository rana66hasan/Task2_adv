import styles from './Navigate.module.css'
import TopPartSection from "../TopPartSection/TopPartSection"
import CardNavigate from '../CardNavigate/CardNavigate'

function Navigate() {
let DataNavigate = [
        {
            tilteCard:"About Us",
            textP:"Discover our Mission, Values, and our unwavering commitment to providing the best learning experience for your child. Learn about our passionate educators and our engaging approach to early education."
        },
        {
            tilteCard : "Academics",
            textP : "Delve into our comprehensive academic programs designed to stimulate young minds, foster creativity, and encourage a love for learning. Explore our well-rounded curriculum that nurtures both intellectual and social development."
        },
        {
            tilteCard:"Student Life",
            textP:"Peek into the vibrant and enriching world of Student Life at Little Learners Academy. Discover the array of extracurricular activities, arts and crafts, sports, and social events that make our school experience truly memorable."
        },
        {
            tilteCard:"Admissions",
            textP:"Learn about our Enrollment Process and how to secure your child's place at Little Learners Academy. Find information about our admission requirements, application deadlines, and available spaces."
        }
    ]
    return (
        <div className={styles.DivBaseNavigate}>
            {/* <TopPartSection
                textDiv="Explore More"
                textHead="Navigate through our Pages"
                textP="Your gateway to discovering a wealth of valuable information about our kindergarten school, Feel free to explore and learn more about the enriching experiences that await your child at our kindergarten school"
            /> */}
            <div className={styles.DivSubNavigate}>
                {
                    DataNavigate?.map(
                        (value2)=>{
                            return(
                                <CardNavigate tilteCard={value2.tilteCard} textP={value2.textP}/>
                            )
                        }
                    )
                }
            </div>
        </div>

    )
}

export default Navigate
