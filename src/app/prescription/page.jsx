// pages/index.js
import Head from 'next/head';
import styles from './page.module.css';

export default function prescription() {
    return (
        <div className={styles.mainContainer}>
            <Head>
                <title>خدمة وصفتي</title>
                <meta name="description" content="إرسال وصفة طبية بطريقة سهلة وسريعة" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap"
                    rel="stylesheet"
                />
                <link
                    rel="stylesheet"
                    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
                />
            </Head>

            <div className={styles.welcomeSection}>
                <h2>مرحباً بك في خدمة وصفتي!</h2>
                <p>يرجى إدخال بياناتك لإرسال وصفة طبية بطريقة سهلة وسريعة.</p>
                <img
                    src="/img1 .svg" // الصورة لازم تكون في مجلد public
                    alt="صورة توضيحية"
                />
            </div>

            <div className={styles.formSection}>
                <div className={styles.formContent}>
                    <h2>حدد الوصفة التي تحتاجها</h2>
                    <form>
                        <div className={styles.inputGroup}>
                            <input type="text" placeholder="رقم الوصفة الطبية" />
                            <i className="fas fa-file-medical"></i>
                        </div>

                        <div className={styles.inputGroup}>
                            <input type="tel" placeholder="رقم الجوال" />
                            <i className="fas fa-phone"></i>
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="details" className={styles.inputLabel}>
                                <i className="fas fa-notes-medical"></i>
                                <h4>تفاصيل الوصفة الطبية</h4>
                            </label>
                            <textarea
                                id="details"
                                placeholder="اكتب تفاصيل الوصفة هنا"
                                rows="5"
                            ></textarea>
                        </div>

                        <button type="submit" className={styles.submitBtn}>
                            إرسال
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}