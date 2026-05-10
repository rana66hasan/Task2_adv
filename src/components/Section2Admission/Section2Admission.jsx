import Card6Admission from '../Card6Admission/Card6Admission'
import TopPartSection from '../TopPartSection/TopPartSection'
import styles from './Section2Admission.module.css'

function Section2Admission() {
    let CardAdmission = [
        {
            number: "01",
            HEadText: "Inquiry",
            Textp: "Submit an inquiry form through our website or contact our admissions office to express your interest in Little Learners Academy."
        },
        {
            number: "02",
            HEadText: "School Tour",
            Textp: "Schedule a personalized school tour to explore our campus, meet our staff, and gain insights into our nurturing learning environment."
        },
        {
            number: "03",
            HEadText: "Application Form",
            Textp: "Complete the application form and provide the required documents, including your child's birth certificate, medical records, and any previous academic records (if applicable)."
        },
        {
            number: "04",
            HEadText: "Parent Interview",
            Textp: "We value parent engagement, and a meeting with our admissions team allows us to understand your child's needs and ensure Little Learners Academy aligns with your family's expectations."
        },
        {
            number: "05",
            HEadText: "Student Assessment",
            Textp: "For certain age groups, a student assessment may be conducted to understand their developmental progress and ensure the best placement."
        },
        {
            number: "06",
            HEadText: "Acceptance",
            Textp: "Once the admission process is complete, you will receive an official acceptance letter from Little Learners Academy."
        },
    ]
    return (
        <div className={styles.DivSection2Admission}>
            <TopPartSection
                textDiv="Process"
                textHead="Admission Process"
                textP="Embark on a remarkable educational journey with us! Our Admission and Enrollment
                    process is the gateway to providing your child with an exceptional learning experience at our kindergarten school"
            />
            <div className={styles.Div2SectionAdmission}>
                {
                    CardAdmission?.map(
                        (value, i) => {
                            return (
                                <Card6Admission key={i}
                                    number={value.number}
                                    HEadText={value.HEadText}
                                    Textp={value.Textp}
                                />
                            )
                        }
                    )
                }
            </div>
        </div>
    )
}

export default Section2Admission
