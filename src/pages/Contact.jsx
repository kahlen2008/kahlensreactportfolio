import { useCallback, useEffect, useRef, useState } from 'react'
import { links } from '../data.js'
import { asset } from '../asset.js'
import usePageTitle from '../usePageTitle.js'

const INITIAL = { name: '', email: '', message: '' }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const FIELDS = [
  { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your Name', autoComplete: 'name' },
  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'example@domain.com', autoComplete: 'email' },
  { name: 'message', label: 'Message', placeholder: 'How can I help you?' },
]

// Returns { fieldName: errorMessage } for every field with a problem
function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Please enter your full name.'
  if (!form.email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!form.message.trim()) errors.message = 'Please share a few details about your enquiry.'
  return errors
}

/**
 * React-controlled contact form: every input's value comes from state,
 * and onChange writes each keystroke back into that state.
 * On a valid submit the form data is logged to the console.
 */
function ContactForm() {
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [sentTo, setSentTo] = useState(null) // sender's name after a successful submit
  const thanksRef = useRef(null)

  useEffect(() => {
    if (sentTo) thanksRef.current?.focus()
  }, [sentTo])

  // One handler for every field: e.target.name picks which key to update
  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' })) // clear that field's error while typing
  }

  function handleSubmit(e) {
    e.preventDefault() // stop the browser reloading the page
    const found = validate(form)
    if (Object.keys(found).length) {
      setErrors(found)
      const first = FIELDS.find((f) => found[f.name])
      document.getElementById(first.name).focus()
      return
    }

    const submission = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      submittedAt: new Date().toISOString(),
    }
    console.log('Contact form submitted:', submission)

    setSentTo(submission.name)
    setForm(INITIAL)
    setErrors({})
  }

  function sendAnother() {
    setSentTo(null)
    requestAnimationFrame(() => document.getElementById('name')?.focus())
  }

  if (sentTo) {
    return (
      <div className="contact-thanks" role="status">
        <div className="modal-icon">
          <i className="fas fa-check" aria-hidden="true"></i>
        </div>
        <h3 className="modal-title" ref={thanksRef} tabIndex={-1}>
          Thank you, {sentTo}!
        </h3>
        <p className="modal-text">Your message has been received. (It was logged to the browser console.)</p>
        <button type="button" className="btn btn-dark contact-btn" onClick={sendAnother}>
          SEND ANOTHER MESSAGE
        </button>
      </div>
    )
  }

  return (
    <form id="contactForm" onSubmit={handleSubmit} noValidate className="contact-form">
      {FIELDS.map((f) => {
        const error = errors[f.name]
        const props = {
          id: f.name,
          name: f.name,
          value: form[f.name],
          onChange: handleChange,
          placeholder: f.placeholder,
          'aria-invalid': !!error,
          'aria-describedby': error ? `${f.name}-error` : undefined,
        }
        return (
          <div className={`form-group ${error ? 'error' : ''}`} key={f.name}>
            <label htmlFor={f.name}>{f.label}</label>
            {f.name === 'message' ? (
              <textarea rows={4} {...props} />
            ) : (
              <input type={f.type} autoComplete={f.autoComplete} {...props} />
            )}
            <div className="error-message" id={`${f.name}-error`}>
              {error}
            </div>
          </div>
        )
      })}

      <button type="submit" className="btn btn-dark contact-btn">
        SEND MESSAGE <i className="fas fa-paper-plane" style={{ marginLeft: 10 }} aria-hidden="true"></i>
      </button>
    </form>
  )
}

function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <div className={`modal-overlay ${open ? 'active' : ''}`} style={{ padding: '2rem' }} onClick={onClose}>
      <div className="modal-content resume-modal" role="dialog" aria-modal="true" aria-label="Resume viewer" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-header">
          <h3>Kahlen Ong - Resume</h3>
          <button type="button" onClick={onClose} aria-label="Close resume viewer">
            <i className="fas fa-times" aria-hidden="true"></i>
          </button>
        </div>
        {/* Only load the PDF once the modal is opened */}
        {open && <iframe src={asset(links.resume)} title="Kahlen Ong resume"></iframe>}
      </div>
    </div>
  )
}

export default function Contact() {
  usePageTitle('Contact')
  const [resumeOpen, setResumeOpen] = useState(false)
  const closeResume = useCallback(() => setResumeOpen(false), [])

  return (
    <>
      <section className="section reveal contact-section">
        <div className="contact-grid">
          <div>
            <h2 className="contact-heading">
              LET'S START <br /> A DIALOGUE.
            </h2>
            <p className="contact-intro">
              Open for collaborations, technical enquiries, and discussions on the future of AI. Direct communication
              is the key to engineering successful solutions.
            </p>

            <div className="contact-actions">
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <i className="fab fa-linkedin-in" aria-hidden="true"></i>
                Connect on LinkedIn
              </a>
              <div className="contact-actions-row">
                <button type="button" className="btn btn-outline" onClick={() => setResumeOpen(true)}>
                  <i className="fas fa-eye" aria-hidden="true"></i>
                  View Resume
                </button>
                <a href={asset(links.resume)} download className="btn btn-outline">
                  <i className="fas fa-file-download" aria-hidden="true"></i>
                  Download My Resume (PDF)
                </a>
              </div>
            </div>
          </div>

          <div className="luxe-card" style={{ padding: '3rem' }}>
            <ContactForm />
          </div>
        </div>
      </section>

      <ResumeModal open={resumeOpen} onClose={closeResume} />
    </>
  )
}
