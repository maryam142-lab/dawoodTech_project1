import styles from '../styles/ContactMainSection.module.css';

function ContactMainSection() {
  return (
    <section className={styles.section} aria-label="Contact form and information">
      <div className={styles.container}>
        <div className={styles.formColumn}>
          <form>
            <div className={styles.row}>
              <input type="text" placeholder="Name" aria-label="Name" />
              <input type="tel" placeholder="Phone" aria-label="Phone" />
            </div>
            <input type="email" placeholder="Email" aria-label="Email" />
            <input type="text" placeholder="Subject" aria-label="Subject" />
            <textarea rows="8" placeholder="Write your message" aria-label="Message"></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>

        <aside className={styles.infoColumn} aria-label="Contact information">
          <div>
            <h3>Address</h3>
            <p>98 West 21th Street, Suite 721 New York NY 10016</p>
          </div>

          <div>
            <h3>Phone</h3>
            <p>(+1) 435 3533</p>
          </div>

          <div>
            <h3>Email</h3>
            <p>info@yourdomain.com</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default ContactMainSection;
