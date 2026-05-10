import styles from './PartHeader.module.css'
function PartHeader({ iimage, titleButton, titlE, Text, isDisplay }) {
  return (
    <div className={styles.DivTopHeader}>
      <img src={iimage} alt='imgHeader' className={styles.ImgBase} />
      <div className={styles.Div1topHeaderDisplay}>
        <button>{titleButton}</button>
        <h2>{titlE}</h2>
      </div>
      <div className={styles.Div2topHeaderDisplay}>
        <div className={styles.DivP}>{Text}</div>
        <div className={isDisplay ? styles.displayBlock : styles.displayNone}>
          <div>
            <img src="/assets/imges/iconContact1.png" alt="img1Contact" />
            <p>hello@littlelearners.com</p>
          </div>
          <div>
            <img src="/assets/imges/iconContact2.png" alt="img2Contact" />
            <p>+91 91813 23 2309</p>
          </div>
          <div>
            <img src="/assets/imges/iconContact3.png" alt="img3Contact" />
            <p>Somewhere in the World</p>
          </div>
          <div>
            <img src="/assets/imges/iconContact4.png" alt="img4Contact" />
            <p>Office Hours - 9am - 6 pm</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PartHeader
