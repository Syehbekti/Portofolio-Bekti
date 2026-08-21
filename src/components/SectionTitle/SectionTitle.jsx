import "./SectionTitle.css";

function SectionTitle({ eyebrow, title }) {
  return (
    <div className="section-title">
      <span className="section-title__dot" />
      <h2>{title}</h2>

      {eyebrow && (
        <span className="section-title__eyebrow">
          {eyebrow}
        </span>
      )}
    </div>
  );
}

export default SectionTitle;
