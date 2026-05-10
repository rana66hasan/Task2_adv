import Body from "../../Section/Body/Body"
import Footer from "../../Section/Footer/Footer"
import Header from "../../Section/Header/Header"
import styles from './Home.module.css'

function Home() {
    return (
        <div className={styles.DivHome}>
            <Header/>
            <Body/>
            <Footer />
        </div>
    )
}

export default Home
