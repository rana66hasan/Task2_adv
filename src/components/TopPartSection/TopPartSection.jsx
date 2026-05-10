import style from './TopPartSection.module.css'

function TopPartSection({textDiv,textHead,textP}) {
    return (
        <div className={style.DivBaseTopSection}>
            <div>{textDiv}</div>
            <h2>{textHead}</h2>
            <p>{textP}</p>
        </div>
    )
}

export default TopPartSection
