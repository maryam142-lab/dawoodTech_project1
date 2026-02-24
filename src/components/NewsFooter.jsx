import styles from '../styles/NewsFooter.module.css';

function NewsFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div>
          <h3>Quick Link</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Terms &amp; Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Help</a></li>
            <li><a href="#">Rooms</a></li>
          </ul>
        </div>

        <div>
          <h3>Support</h3>
          <ul>
            <li><a href="#">Our Location</a></li>
            <li><a href="#">The Hosts</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Restaurant</a></li>
          </ul>
        </div>

        <div>
          <h3>Contact Info</h3>
          <p>98 West 21th Street, Suite 721 New York NY 10016</p>
          <p>(+1) 435 3533</p>
          <p>info@yourdomain.com</p>
        </div>

        <div>
          <h3>Subscribe</h3>
          <p>Sign up for our newsletter</p>
          <form className={styles.form}>
            <input type="email" placeholder="Your email..." aria-label="Your email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>
    </footer>
  );
}

export default NewsFooter;
