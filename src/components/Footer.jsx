import styles from '../styles/Footer.module.css';

const quickLinks = ['About Us', 'Terms & Conditions', 'Privacy Policy', 'Help', 'Rooms'];
const locationLinks = ['Our Location','The Hosts', 'About', 'Contact', 'Restaurant'];

function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.grid}>
        <div>
          <h3>Quick Link</h3>
          <ul className={styles.linkList}>
            {quickLinks.map((link) => (
              <li key={link}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Support</h3>
          <ul className={styles.linkList}>
            {locationLinks.map((link) => (
              <li key={link}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Contact Info</h3>
          <address className={styles.address}>
            <strong>Address:</strong>
            <br />
            98 West 21th Street, Suite 721 New York NY 10016
            <br />
            <br />
            <strong>Phone:</strong>
            <br />
            (+1) 435 3533
            <br />
            <br />
            <strong>Email:</strong>
            <br />
            info@yourdomain.com
          </address>
        </div>

        <div>
          <h3>Subscribe</h3>
          <p className={styles.subscribeText}>Sign up for our newsletter</p>
          <form className={styles.subscribeForm}>
            <input type="email" placeholder="Your email" aria-label="Your email" />
            <button type="submit" className={styles.sendButton} aria-label="Send email">
              &#10148;
            </button>
          </form>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>
          Copyright © 2026 All rights reserved | This template is made with <span aria-hidden="true">&#10084;</span> by Colorlib
        </p>
        <br />
        <div className={styles.socials} aria-label="Social links">
          <a href="#" aria-label="Facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M13.5 8.5V6.7c0-.7.5-.9 1-.9H16V3h-2.2C11.4 3 10 4.4 10 6.9v1.6H8v2.8h2V21h3.5v-9.7h2.3l.3-2.8h-2.6z" />
            </svg>
          </a>
          <a href="#" aria-label="Twitter">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 5.8c-.7.3-1.4.6-2.2.7.8-.5 1.3-1.2 1.6-2.1-.8.5-1.6.8-2.5 1-1.4-1.5-3.9-1.2-4.9.7-.4.8-.5 1.6-.2 2.4-3.1-.2-5.9-1.6-7.8-4-.9 1.6-.5 3.5.9 4.6-.6 0-1.2-.2-1.7-.5 0 1.8 1.2 3.4 3 3.8-.6.2-1.2.2-1.8.1.5 1.5 1.9 2.5 3.5 2.6-1.3 1-2.9 1.6-4.6 1.6H4c1.8 1.1 3.8 1.8 5.9 1.8 7.1 0 11.1-6 10.8-11.4.8-.6 1.5-1.3 2-2.1z" />
            </svg>
          </a>
          <a href="#" aria-label="Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5.5A4.5 4.5 0 1 0 16.5 12 4.5 4.5 0 0 0 12 7.5zm6-.7a1.1 1.1 0 1 0 1.1 1.1A1.1 1.1 0 0 0 18 6.8zM12 9a3 3 0 1 1-3 3 3 3 0 0 1 3-3z" />
            </svg>
          </a>
          <a href="#" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 8.5h3V21H5zM6.5 3A1.8 1.8 0 1 0 8.3 4.8 1.8 1.8 0 0 0 6.5 3zM10 8.5h2.8v1.7h.1A3.1 3.1 0 0 1 15.7 8c3 0 3.5 2 3.5 4.7V21h-3v-7.4c0-1.8 0-4-2.4-4s-2.8 1.9-2.8 3.9V21h-3z" />
            </svg>
          </a>
          <a href="#" aria-label="YouTube">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21.8 8.2a2.8 2.8 0 0 0-2-2C18 5.7 12 5.7 12 5.7s-6 0-7.8.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1.7 12a29 29 0 0 0 .5 3.8 2.8 2.8 0 0 0 2 2c1.8.5 7.8.5 7.8.5s6 0 7.8-.5a2.8 2.8 0 0 0 2-2 29 29 0 0 0 .5-3.8 29 29 0 0 0-.5-3.8zM10 15.2V8.8l5.4 3.2z" />
            </svg>
          </a>
        </div>
        
      </div>
    </footer>
  );
}

export default Footer;
