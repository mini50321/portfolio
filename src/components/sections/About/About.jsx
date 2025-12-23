import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a full-stack developer with over 7 years of professional experience specializing in building scalable 
              web applications. My core expertise lies in modern frontend frameworks including React, Angular, and Vue.js, 
              complemented by robust backend development using Node.js, Django, and Python. I have extensive experience 
              with WordPress, Shopify, and WooCommerce, along with proficiency in database management and cloud services.
            </p>
            <p>
              In addition to my primary full-stack development work, I offer supplementary services as a freelance graphic 
              designer and content writer. I specialize in creating unique and compelling designs for logos, branding, 
              websites, and print materials, while also crafting clear and engaging content that enhances the message of 
              every project.
            </p>
            <p>
              I also have extensive experience as a Unity developer, creating 2D/3D applications, interactive simulations, 
              and game prototypes. Additionally, I utilize 3ds Max and SketchUp to create sophisticated 3D models, 
              architectural visuals, and immersive design projects. Working with startups and established companies, I've 
              always focused on understanding each client's goals and transforming their ideas into creative and effective 
              outcomes.
            </p>
            <div className="about-stats">
              <div className="stat-item">
                <h3>100+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat-item">
                <h3>7+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat-item">
                <h3>50+</h3>
                <p>Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

