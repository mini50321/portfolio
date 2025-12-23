import { useState, useRef, useEffect } from 'react'
import { FaGithub, FaLinkedin, FaEnvelope, FaCamera } from 'react-icons/fa'
import './Hero.css'

const Hero = () => {
  const [profileImage, setProfileImage] = useState(null)
  const fileInputRef = useRef(null)

  useEffect(() => {
    const savedImage = localStorage.getItem('profileImage')
    if (savedImage) {
      setProfileImage(savedImage)
    }
  }, [])

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const imageData = reader.result
        setProfileImage(imageData)
        localStorage.setItem('profileImage', imageData)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Hi, I'm a <span className="highlight">Full-Stack Developer</span>
          </h1>
          <h2 className="hero-subtitle">7+ Years of Professional Experience</h2>
          <p className="hero-description">
            I'm a full-stack developer with over 7 years of hands-on experience building high-quality web applications. 
            I specialize in modern frontend frameworks like React, Angular, and Vue, and I'm equally proficient on the 
            backend with Node.js, Django, and Python. Additionally, I bring expertise in graphic design, content writing, 
            and 3D development to deliver comprehensive solutions.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get In Touch
            </a>
          </div>
          <div className="hero-social">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="mailto:coin2050830@gmail.com" aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-avatar-container">
            {profileImage ? (
              <img src={profileImage} alt="Profile" className="hero-avatar-img" />
            ) : (
              <div className="hero-avatar"></div>
            )}
            <button 
              className="photo-upload-btn"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Upload photo"
            >
              <FaCamera />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse"></div>
      </div>
    </section>
  )
}

export default Hero

