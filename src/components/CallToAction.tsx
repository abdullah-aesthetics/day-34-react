interface CallToActionProps {
  heading: string
  text: string
  buttonLabel: string
}

function CallToAction({ heading, text, buttonLabel }: CallToActionProps) {
  return (
    <section className="section" id="get-started">
      <div className="container">
        <div className="cta">
          <h2>{heading}</h2>
          <p>{text}</p>
          <a className="button button-light" href="#top">
            {buttonLabel}
          </a>
        </div>
      </div>
    </section>
  )
}

export default CallToAction
