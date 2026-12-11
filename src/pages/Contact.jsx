import { useState } from "react"
import { contact, faqs } from "../data/content.js"
import { useTitle } from "../useTitle.js"

export default function Contact() {
  useTitle("Contact")
  const [sent, setSent] = useState(false)

  function onSubmit(event) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="wrap page">
      <div className="page-intro">
        <p className="section-label">Questions</p>
        <h1 className="page-title">{contact.title}</h1>
        <p className="lede">{contact.lede}</p>
      </div>

      <div className="about-grid">
        <div>
          <div className="contact-block">
            <p>
              <strong>{contact.name}</strong>
            </p>
            <p className="note">{contact.email}</p>
            <p className="note">{contact.note}</p>
          </div>
          {sent ? (
            <p className="coming" role="status">
              This form isn’t connected, so the note was not sent. Use the email above once
              Harley adds it.
            </p>
          ) : (
            <form className="form" onSubmit={onSubmit}>
              <label>
                Name
                <input name="name" type="text" required autoComplete="name" />
              </label>
              <label>
                Email
                <input name="email" type="email" required autoComplete="email" />
              </label>
              <label>
                Message
                <textarea name="message" required />
              </label>
              <button className="button" type="submit">
                Send
              </button>
            </form>
          )}
        </div>
        <div>
          <h2 className="page-title" style={{ fontSize: "2rem" }}>
            Common questions
          </h2>
          <div className="faq">
            {faqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
