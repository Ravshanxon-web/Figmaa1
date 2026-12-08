function Header() {
  return (
    <header className="header">
      <a href="#home" className="logo">
        <span>R.Q.</span>
        <p>Qosimxonov Ravshanxon</p>
      </a>

      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="/cv.pdf" download className="cv-btn">
        Download CV ↗
      </a>
    </header>
  );
}

export default Header;