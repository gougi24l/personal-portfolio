import profilePic from "../assets/IMG_0616.jpg";

function Home() {
  return (
    <section className="page home">
      <div className="hero-text">
        <h1>Hi, I’m Lina Gougil!</h1>
        <p>
          I’m a computer science student interested in software development and design, AI and prompt engineering, as well as building any kind of creative technology project!
        </p>
        <a className="button" href="/projects">
          View My Projects
        </a>
      </div>

      <div className="avatar">
        <img src={profilePic} alt="Profile" />
      </div>
    </section>
  );
}

export default Home;