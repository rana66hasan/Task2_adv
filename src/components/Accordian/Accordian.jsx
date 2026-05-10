import styles from './Accordian.module.css'
import { useState } from "react"
function Accordian() {
    const [selected, setSelected] = useState(null)
    function toggle(i) {
        if (selected === i) {
            return setSelected(null)
        }
        setSelected(i)
    }
    return (
        <div className={styles.DivBaseAccordian}>
            {
                DataAccordion.map(
                    (item, i) => (
                        <div className={selected == i ? styles.DivSubAccordianColor : styles.DivSubAccordian}>
                            <div className={styles.DivHeaderQuestion} onClick={() => toggle(i)}>
                                <p className={styles.p1}>{item.question}</p>
                                <p className={styles.p2}>{selected === i ? '-' : '+'}</p>
                            </div>
                            <div className={selected == i ? styles.shoeAnswer : styles.hiddenanswer}>{item.answer}</div>
                        </div>
                    )
                )
            }
        </div>
    )
}

export default Accordian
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