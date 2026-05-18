const projects = [
  {
    title: "Weather and News App",
    description:
      "A React app that displays weather information and news using APIs.",
  },
  {
    title: "Personal Portfolio",
    description:
      "A responsive portfolio website built with React and React Router.",
  },
  {
    title: "MIPS Simulator",
    description:
      "A systems project that simulates parts of a MIPS CPU and instruction execution.",
  },
];

function Projects() {
  return (
    <section className="page">
      <h1>Projects</h1>
      <p>Here are some projects I have worked on.</p>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <a href="#">View More</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;