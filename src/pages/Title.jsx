import "./Title.css";

const Title = ({ children }) => {
  return (
    <div className="section-title">
      <span className="section-title-line" />
      <h2>{children}</h2>
      <span className="section-title-line" />
    </div>
  );
};

export default Title;