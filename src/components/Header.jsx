function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="logo" href="#top">
          <span className="logo-mark">SA</span>
          <span className="logo-text">Soul Agency</span>
        </a>
        <nav className="nav">
          <a href="#top">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
