import TopPartSection from '../TopPartSection/TopPartSection'
import styles from './Section3Admission.module.css'

function Section3Admission() {
    return (
        <div className={styles.DivBaseSection2Admission}>
            <TopPartSection
                textDiv="Our Features"
                textHead="Fee Structure"
                textP="Our fee structure is transparent, and we strive to keep
                    our fees competitive within the education sector. The fees vary based on the program,
                    age group, and any additional services chosen."
            />
            <div className={styles.SchedularAdmissionBottom}>
                <div className={styles.DivTable}>
                    <table className={styles.Table1}>
                        <thead className={styles.THeader1}>
                            <tr>
                                <th>Program</th>
                                <th>Age Group</th>
                                <th>Annual Tuition</th>
                                <th>Registration Fee</th>
                                <th>Activity Fee</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Nursery</td>
                                <td>2 - 3 Years</td>
                                <td>$1,686</td>
                                <td>$162</td>
                                <td>$12</td>
                            </tr>
                            <tr>
                                <td>Pre - Kindergartens</td>
                                <td>3 - 4 Years</td>
                                <td>$2,686</td>
                                <td>$220</td>
                                <td>$16</td>
                            </tr>
                            <tr>
                                <td>Kindergarten</td>
                                <td>4 - 5 Years</td>
                                <td>$3,686</td>
                                <td>$340</td>
                                <td>$20</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className={styles.DivTable}>
                    <table  className={styles.Table1}>
                        <thead className={styles.THeader1}>
                            <tr>
                                <th colSpan="2"><h3>Additional Services</h3></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Before and After-School Care</td>
                                <td>$120 / per month</td>
                            </tr>
                            <tr>
                                <td>Language Immersion Program</td>
                                <td>$60 / per semester</td>
                            </tr>
                            <tr>
                                <td>Transportation (optional)</td>
                                <td>$80 / per month</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Section3Admission
