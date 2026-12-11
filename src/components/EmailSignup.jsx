import { useState } from "react"

export default function EmailSignup() {
  const [email, setEmail] = useState("")
  const [done, setDone] = useState(false)

  function onSubmit(event) {
    event.preventDefault()
    if (!email.trim()) return
    setDone(true)
  }

  return (
    <div>
      <p>Notes, when the collection is ready.</p>
      {done ? (
        <p>
          Thank you. The list isn’t open yet, so this address was not saved. [Harley: connect
          this form to your email tool.]
        </p>
      ) : (
        <form className="signup" onSubmit={onSubmit}>
          <label className="sr" htmlFor="signup-email" style={{ position: "absolute", left: "-999px" }}>
            Email address
          </label>
          <input
            id="signup-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="Email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <button className="button" type="submit">
            Sign up
          </button>
        </form>
      )}
    </div>
  )
}
