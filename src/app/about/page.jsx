'use client';

import { useRef } from 'react';
import styles from './page.module.css';
import { FaGlobe, FaEnvelope, FaPhone, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function ContactPage() {
    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const phoneRef = useRef(null);
    const messageRef = useRef(null);

    // لإضافة أو إزالة focus class عند التركيز أو الخروج
    const handleFocus = (e) => {
        e.target.parentNode.classList.add(styles.focus);
    };
    const handleBlur = (e) => {
        if (!e.target.value) {
            e.target.parentNode.classList.remove(styles.focus);
        }
    };

    return (
        <div className={styles.container}>
            <span className={styles.bigCircle}></span>
            <img src="/img/shape.png" className={styles.square} alt="" />
            <div className={styles.form}>
                <div className={styles.contactInfo}>
                    <h3 className={styles.title}>تواصل معنا للحصول على نصيحة طبية</h3>
                    <p className={styles.text}>
                        نحن هنا لمساعدتك! إذا كنت بحاجة إلى استشارة أو نصيحة طبية من الصيدلي، لا تتردد في مراسلتنا عبر النموذج أو وسائل الاتصال التالية.
                    </p>
                    <div className={styles.info}>
                        <div className={styles.information}>
                            <FaGlobe />
                            <p>92 شارع شيري، مدينة الشروق، القاهرة</p>
                        </div>
                        <div className={styles.information}>
                            <FaEnvelope />
                            <p>info@pharmacare.com</p>
                        </div>
                        <div className={styles.information}>
                            <FaPhone />
                            <p>010-1234-5678</p>
                        </div>
                    </div>
                    <div className={styles.socialMedia}>
                        <p>تابعنا على:</p>
                        <div className={styles.socialIcons}>
                            <a href="#"><FaFacebookF /></a>
                            <a href="#"><FaTwitter /></a>
                            <a href="#"><FaInstagram /></a>
                            <a href="#"><FaLinkedinIn /></a>
                        </div>
                    </div>
                </div>
                <div className={styles.contactForm}>
                    <span className={`${styles.circle} ${styles.one}`}></span>
                    <span className={`${styles.circle} ${styles.two}`}></span>
                    <form autoComplete="off">
                        <h3 className={styles.title}>أرسل استفسارك</h3>
                        <div className={styles.inputContainer}>
                            <input
                                type="text"
                                name="name"
                                className={styles.input}
                                ref={nameRef}
                                onFocus={handleFocus}
                                onBlur={handleBlur}
                            />
                            <label>الاسم الكامل</label>

                        </div>
                        <div className={styles.inputContainer}>
                            <input
                                type="email"
                                name="email"
                                className={styles.input}
                                ref={emailRef}
                                onFocus={handleFocus}
                                onBlur={handleBlur}
                            />
                            <label>البريد الإلكتروني</label>

                        </div>
                        <div className={styles.inputContainer}>
                            <input
                                type="tel"
                                name="phone"
                                className={styles.input}
                                ref={phoneRef}
                                onFocus={handleFocus}
                                onBlur={handleBlur}
                            />
                            <label>رقم الهاتف</label>

                        </div>
                        <div className={`${styles.inputContainer} ${styles.textarea}`}>
                            <textarea
                                name="message"
                                className={styles.input}
                                ref={messageRef}
                                onFocus={handleFocus}
                                onBlur={handleBlur}
                            ></textarea>
                            <label>ما هي حالتك الصحية أو سؤالك؟</label>
                            <span>اكتب استفسارك هنا</span>
                        </div>
                        <input type="submit" value="إرسال" className={styles.btn} />
                    </form>
                </div>
            </div>
        </div>
    );
}