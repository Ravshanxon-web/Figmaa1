
import './Projects.css'

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>

      <div className="projects-container">
        <div className="project-item">
          <h3>Food Website</h3>
          <p>A simple food ordering website built with React.</p>
          <span>React, CSS</span>
        </div>

        <div className="project-item">
          <h3>Portfolio Website</h3>
          <p>A personal website to show my skills and experience.</p>
          <span>HTML, CSS, JavaScript</span>
        </div>

        <div className="project-item">
          <h3>English Course</h3>
          <p>A simple website for learning English.</p>
          <span>React, CSS</span>
        </div>
      </div>
    </section>
  )
}

export default Projects
