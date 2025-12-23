import { FaReact, FaNodeJs, FaPython, FaJs, FaHtml5, FaCss3Alt, FaGitAlt, FaAws, FaPenFancy, FaImage, FaCube } from 'react-icons/fa'
import { SiTypescript, SiMongodb, SiPostgresql, SiDocker, SiAngular, SiVuedotjs, SiDjango, SiWordpress, SiShopify, SiWoo } from 'react-icons/si'
import { Md3DRotation, MdContentCopy } from 'react-icons/md'
import './Skills.css'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Full-Stack Development',
      skills: [
        { name: 'React', icon: <FaReact />, level: 92 },
        { name: 'Angular', icon: <SiAngular />, level: 78 },
        { name: 'Vue.js', icon: <SiVuedotjs />, level: 82 },
        { name: 'JavaScript', icon: <FaJs />, level: 95 },
        { name: 'TypeScript', icon: <SiTypescript />, level: 88 },
        { name: 'Node.js', icon: <FaNodeJs />, level: 90 },
        { name: 'Python', icon: <FaPython />, level: 88 },
        { name: 'Django', icon: <SiDjango />, level: 85 },
        { name: 'MongoDB', icon: <SiMongodb />, level: 80 },
        { name: 'PostgreSQL', icon: <SiPostgresql />, level: 82 },
        { name: 'HTML5/CSS3', icon: <FaHtml5 />, level: 98 },
        { name: 'WordPress', icon: <SiWordpress />, level: 93 },
        { name: 'Shopify', icon: <SiShopify />, level: 87 },
        { name: 'WooCommerce', icon: <SiWoo />, level: 90 },
        { name: 'Git', icon: <FaGitAlt />, level: 92 },
        { name: 'Docker', icon: <SiDocker />, level: 72 },
        { name: 'AWS', icon: <FaAws />, level: 68 }
      ]
    },
    {
      title: 'Auxiliary: Graphic Design',
      skills: [
        { name: 'Logo Design', icon: <FaImage />, level: 96 },
        { name: 'Branding', icon: <FaPenFancy />, level: 94 },
        { name: 'Web Design', icon: <FaHtml5 />, level: 91 },
        { name: 'Print Design', icon: <FaImage />, level: 88 },
        { name: 'Adobe Photoshop', icon: <FaImage />, level: 93 },
        { name: 'Adobe Illustrator', icon: <FaPenFancy />, level: 91 },
        { name: 'Adobe XD', icon: <FaImage />, level: 83 },
        { name: 'Inkscape', icon: <FaPenFancy />, level: 79 }
      ]
    },
    {
      title: 'Auxiliary: Content Writing',
      skills: [
        { name: 'Copywriting', icon: <MdContentCopy />, level: 94 },
        { name: 'Content Strategy', icon: <FaPenFancy />, level: 89 },
        { name: 'SEO Writing', icon: <FaPenFancy />, level: 86 },
        { name: 'Technical Writing', icon: <FaPenFancy />, level: 84 }
      ]
    },
    {
      title: 'Auxiliary: 3D & Game Development',
      skills: [
        { name: 'Unity', icon: <FaCube />, level: 87 },
        { name: '2D/3D Applications', icon: <FaCube />, level: 89 },
        { name: 'Interactive Simulations', icon: <Md3DRotation />, level: 81 },
        { name: 'Game Prototypes', icon: <FaCube />, level: 83 },
        { name: '3ds Max', icon: <Md3DRotation />, level: 91 },
        { name: 'SketchUp', icon: <Md3DRotation />, level: 86 },
        { name: '3D Modeling', icon: <FaCube />, level: 88 },
        { name: 'Architectural Visualization', icon: <Md3DRotation />, level: 84 }
      ]
    }
  ]

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skill-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
                      <div className="skill-icon">{skill.icon}</div>
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-progress"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

