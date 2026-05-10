import { Form } from 'react-router-dom'
import TopPartSection from '../TopPartSection/TopPartSection'
import styles from './Section2Contact.module.css'

function Section2Contact() {
    return (
        <div className={styles.DivSection2Contact}>
            <TopPartSection
                textDiv="Contact Form"
                textHead="Student Information"
                textP="If you have specific questions or wish to request more information about Little Learners Academy, please complete the contact form below. Kindly provide the following details to help us better understand your needs"
            />
            <div className={styles.div2ContactDivBase}>
                <div className={styles.Possition}>
                    <img src="/assets/imges/imgContact1.png" alt="img1" />
                    <img src="/assets/imges/imgContact2.png" alt="img2" />
                    <img src="/assets/imges/imgContact3.png" alt="img3" />
                </div>
                <form className={styles.DivForm}>
                    <div className={styles.DivInput}>
                        <label htmlFor='ParentName'>Parent Name</label>
                        <input placeholder='Enter Parent Name' type='text' id='ParentName' required />
                    </div>
                    <div className={styles.DivInput}>
                        <label htmlFor='Email'>Email Address</label>
                        <input placeholder='Enter Email Address' type='email' id='Email' required />
                    </div>
                    <div className={styles.DivInput}>
                        <label htmlFor='Phone'>Phone Number</label>
                        <input placeholder='Enter Phone Number' type='number' id='Phone' required />
                    </div>
                    <div className={styles.DivInput}>
                        <label htmlFor='StudentName'>Student Name</label>
                        <input placeholder='Enter Student Name' type='text' id='StudentName' required />
                    </div>
                    <div className={styles.DivInput}>
                        <label htmlFor='Age'>Student Age</label>
                        <input placeholder='Enter Student Age' type='number' id='Age' required />
                    </div>
                    <div className={styles.DivInput}>
                        <label htmlFor='Select'>Program of Intrest</label>
                        <select id='Select' required>
                            <option>Select Program</option>
                            <option>Program1</option>
                            <option>Program2</option>
                            <option>Program3</option>
                        </select>
                    </div>
                    <div className={styles.DivTexrArea}>
                        <label htmlFor='Text' required>Message</label>
                        <textarea placeholder='Enter your Message' id='Text'></textarea>
                    </div>
                    <button type='submit' className={styles.Button}>Submit</button>
                </form>
            </div>
        </div>
    )
}

export default Section2Contact
