function Skills() {
  const skills = [
    "Teamwork",
    "Communication",
    "Critical Thinking",
    "Time Management",
  ];

  return (
    <section className="skills" id="skills">
      <h2>Skills</h2>
      <div className="skill-box">
        {skills.map((skill, index) => (
          <span key={index} className="skill">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;
