function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-inner">
        <div className="footer-col">
          <h3 className="logo-text">Soul Agency</h3>
          <p>Stationery and accessories for work, school, and everyday life.</p>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <p>hello@soulagency.shop</p>
          <p>+1 (555) 019-2834</p>
          <p>24 Paper Lane, Portland, OR</p>
        </div>
        <div className="footer-col">
          <h4>Hours</h4>
          <p>Mon–Fri: 9am – 6pm</p>
          <p>Sat: 10am – 4pm</p>
          <p>Sun: Closed</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Soul Agency. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
