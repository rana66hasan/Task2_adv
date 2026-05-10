import styles from './TopHeader.module.css'

function TopHeader() {
  return (
    <div className={styles.DivTop1}>
      <img src="/assets/imges/DesignTop1.png" alt="design1" className={styles.design1} />
      <img src="/assets/imges/DesignTop2.png" alt="design2" className={styles.design2} />
      <div className={styles.DivTop2}>
        <p>Admission is Open, Grab your seat now</p>
        <img src="/assets/imges/IconTop.png" alt="icon" />
      </div>
      <img src="/assets/imges/DesignTop3.png" alt="design3" className={styles.design3} />
      <img src="/assets/imges/DesignTop4.png" alt="design4" className={styles.design4} />
    </div>
  )
}

export default TopHeader
