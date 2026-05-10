import styles from './Footer.module.css'
function Footer() {
  return (
    <div className={styles.DivBaseFooter}>
      <div className={styles.DivSub1Footer}>
        <div className={styles.DivSub1Footer1}>
          <div className={styles.DivSub1Footer11}>
            <img src="/assets/imges/imgFooter.png" alt="imgFooter" className={styles.DivSub1Footer11img} />
            <img src="/assets/imges/textFooter.png" alt="imgFooter" className={styles.DivSub1Footer11img2} />
          </div>
          <p className={styles.DivSub1Footer1P}>We believe in the power of play to foster creativity, problem-solving skills, and imagination.</p>
          <div className={styles.DivSub1Footer12}>
            <button><img src="/assets/imges/emailIcon.png" alt="emaillcon" /></button>
            <p>hello@littlelearners.com</p>
          </div>
          <div className={styles.DivSub1Footer12}>
            <button><img src="/assets/imges/phoneIcon.png" alt="phonellcon" /></button>
            <p>+91 91813 23 2309</p>
          </div>
          <div className={styles.DivSub1Footer12}>
            <button><img src="/assets/imges/possitionIcon.png" alt="possitionIcon" /></button>
            <p>Somewhere in the World</p>
          </div>
        </div>
        <div className={styles.DivSub1Footer2}>
          <div className={styles.DivSub1Footer21}>
            <h4>Home</h4>
            <ul>
              <li>
                <a href='#'>Features</a>
              </li>
              <li>
                <a href='#'>Our Testimonials</a>
              </li>
              <li>
                <a href='#'>FAQ</a>
              </li>
            </ul>
          </div>
          <div className={styles.DivSub1Footer21}>
            <h4>About Us</h4>
            <ul>
              <li>
                <a href='#'>Our Mission</a>
              </li>
              <li>
                <a href='#'>Our Vission</a>
              </li>
              <li>
                <a href='#'>Awards and Recognitions</a>
              </li>
              <li>
                <a href='#'>History</a>
              </li>
              <li>
                <a href='#'>Teachers</a>
              </li>
            </ul>
          </div>
          <div className={styles.DivSub1Footer21}>
            <h4>Academics</h4>
            <ul>
              <li>
                <a href='#'>Special Features</a>
              </li>
              <li>
                <a href='#'>Gallery</a>
              </li>
            </ul>
          </div>
          <div className={styles.DivSub1Footer21}>
            <h4>Contact Us</h4>
            <ul>
              <li>
                <a href='#'>Information</a>
              </li>
              <li>
                <a href='#'>Map & Direction</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.DivSub2Footer}></div>

      <div className={styles.DivSub3Footer}>
        <div className={styles.DivSub3Footer1}>
          <p>Terms of Service</p>
          <div></div>
          <p>Privacy Policy</p>
          <div></div>
          <p>Cookie Policy</p>
        </div>
        <div className={styles.DivSub3Footer2}>
          <div><img src="/assets/imges/facebook.png" alt="facebook" /></div>
          <div><img src="/assets/imges/twiter.png" alt="twiter" /></div>
          <div><img src="/assets/imges/linked.png" alt="linked" /></div>
        </div>
      </div>

      <div className={styles.DivSub4Footer}></div>

      <div className={styles.DivSub5Footer}>Copyright © [2023] Little Learners Academy. All rights reserved.</div>
      
    </div>
  )
}

export default Footer
