interface CallToActionProps {
  title: string;
  description: string;
  buttonLabel: string;
  onButtonClick: () => void;
}

function CallToAction({ title, description, buttonLabel, onButtonClick }: CallToActionProps) {
  return (
    <section className="cta" id="cta">
      <div className="container cta-inner">
        <h2>{title}</h2>
        <p>{description}</p>
        <button className="btn btn-dark" type="button" onClick={onButtonClick}>
          {buttonLabel}
        </button>
      </div>
    </section>
  );
}

export default CallToAction;
