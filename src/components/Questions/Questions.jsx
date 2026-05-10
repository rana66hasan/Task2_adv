
import Accordian from '../Accordian/Accordian'
import TopPartSection from '../TopPartSection/TopPartSection'
import styles from './Questions.module.css'

function Questions() {
    let DataAccordion = [
        {
            question: "What are the school hours at Little Learners Academy?",
            answer: "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
            bool: 'true'
        },
        {
            question: "How do you handle food allergies and dietary restrictions?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quas aliquam eius sunt, iusto in fuga?"
        },
        {
            question: "Is there a uniform policy for students?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quas aliquam eius sunt, iusto in fuga?"
        },
        {
            question: "What is the teacher-to-student ratio at Little Learners Academy?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quas aliquam eius sunt, iusto in fuga?"
        },
        {
            question: "What extracurricular activities are available for students?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quas aliquam eius sunt, iusto in fuga?"
        },
        {
            question: "How do you handle discipline and behavior management?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quas aliquam eius sunt, iusto in fuga?"
        },
        {
            question: "What extracurricular activities are available for students?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quas aliquam eius sunt, iusto in fuga?"
        },
        {
            question: "How do I apply for admission to Little Learners Academy?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quas aliquam eius sunt, iusto in fuga?"
        }
    ]
    return (
        <div className={styles.DivBaseQuestion}>
            <TopPartSection
                textDiv="Solutions For The Doubts"
                textHead="Frequently Asked Questions"
                textP="Find all the essential information you need in our FAQ section, designed to address the most frequently asked questions and help you make informed decisions for your child's education."
            />
            <Accordian />
        </div>
    )
}

export default Questions
