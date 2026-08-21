import "./SkillLogo.css";

function SkillLogo({ skill }) {
  return (
    <article className={`skill-logo skill-logo--${skill.theme}`}>
      <img src={skill.image} alt={skill.name} />

      <div>
        <h3>{skill.name}</h3>
        <p>{skill.description}</p>
      </div>
    </article>
  );
}

export default SkillLogo;
