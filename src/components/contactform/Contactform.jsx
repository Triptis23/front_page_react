import Button from '../button/Button';
import styles from './Contactform.module.css';
import {MdMessage} from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { IoMail } from "react-icons/io5";

const Contactform = () => {
    
  return (
    <section className={
        `${styles.container}`
    }>
        <div className={styles.conform}>
            <div className={styles.top_button}>
                 <Button text="VIA SUPPORT CHAT"
            icon={<MdMessage fontSize="24px"/>}
            />
            <Button text="VIA CALL"
            icon={<IoCallSharp fontSize="24px"/>}
            />


            </div>
           <Button 
           isOutline={true}
           text="VIA MAIL"
            icon={<IoMail fontSize="24px"/>}
            />
            <form>
            <div className={styles.form_control}>
            <label htmlfor="name">Name</label>
            <input type="text"name ="name"/>
            </div>

             <div className={styles.form_control}>
            <label htmlFor="email">Email</label>
            <input type="email" name="email" />
          </div>

          <div className={styles.form_control}>
            <label htmlFor="text">Text</label>
            <textarea name="text" rows="8" />
          </div>
           <div
            style={{
              display: "flex",
              justifyContent: "end",
            }}
          >
            <Button text="SUBMIT BUTTON" />
          </div>
        </form>
        </div> 
        <div className={styles.conimage}></div>
         <img src="/images/neww.png" alt="contact image" />

    </section>
  )
}

export default Contactform