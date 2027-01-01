import { useEffect, useRef, useState, type FormEvent } from 'react'
import { bookingSection, isServiceId, type BookingFieldName, type ServiceId } from './content'

export interface BookingSelection {
  serviceId: ServiceId
  /** Changes on every click so choosing the same service again still applies. */
  key: number
}

type Values = Record<BookingFieldName, string>
type Errors = Partial<Record<BookingFieldName, string>>

const { fields, fieldOrder, eventTypeOptions, confirmation } = bookingSection

const emptyValues: Values = {
  name: '',
  email: '',
  eventType: '',
  date: '',
  location: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/

function localToday() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

function validate(values: Values): Errors {
  const errors: Errors = {}
  for (const name of fieldOrder) {
    const field = fields[name]
    const value = values[name].trim()
    if (!value) {
      if (field.required) errors[name] = field.requiredError
      continue
    }
    if (name === 'email' && !EMAIL_PATTERN.test(value)) errors[name] = field.invalidError
    if (name === 'date' && value < localToday()) errors[name] = field.invalidError
    if (name === 'eventType' && !isServiceId(value)) errors[name] = field.requiredError
  }
  return errors
}

const serviceLabel = (id: string) => eventTypeOptions.find((o) => o.value === id)?.label ?? id

function formatDate(iso: string) {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function BookingForm({ selection }: { selection: BookingSelection | null }) {
  const [values, setValues] = useState<Values>(emptyValues)
  const [errors, setErrors] = useState<Errors>({})
  const [attempted, setAttempted] = useState(false)
  const [submitted, setSubmitted] = useState<Values | null>(null)
  const [preselected, setPreselected] = useState<ServiceId | null>(null)
  const [appliedKey, setAppliedKey] = useState(0)

  const formRef = useRef<HTMLFormElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const confirmationRef = useRef<HTMLHeadingElement>(null)
  const resetFocus = useRef(false)

  if (selection && selection.key !== appliedKey) {
    setAppliedKey(selection.key)
    const base = submitted ? emptyValues : values
    const next = { ...base, eventType: selection.serviceId }
    setValues(next)
    setSubmitted(null)
    setPreselected(selection.serviceId)
    if (submitted) {
      setAttempted(false)
      setErrors({})
    } else if (attempted) {
      setErrors(validate(next))
    }
  }

  useEffect(() => {
    if (!selection) return
    const panel = panelRef.current
    panel?.scrollIntoView({ block: 'start' })
    panel?.focus({ preventScroll: true })
  }, [selection])

  useEffect(() => {
    if (submitted) {
      panelRef.current?.scrollIntoView({ block: 'start' })
      confirmationRef.current?.focus({ preventScroll: true })
    } else if (resetFocus.current) {
      resetFocus.current = false
      panelRef.current?.focus({ preventScroll: true })
    }
  }, [submitted])

  const fieldElement = (name: BookingFieldName) =>
    formRef.current?.elements.namedItem(name) as HTMLElement | null | undefined

  function update(name: BookingFieldName, value: string) {
    const next = { ...values, [name]: value }
    setValues(next)
    if (name === 'eventType') setPreselected(null)
    if (attempted) setErrors(validate(next))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validate(values)
    setAttempted(true)
    setErrors(found)
    const firstInvalid = fieldOrder.find((name) => found[name])
    if (firstInvalid) {
      fieldElement(firstInvalid)?.focus()
      return
    }
    const cleaned = { ...values }
    for (const name of fieldOrder) cleaned[name] = values[name].trim()
    setSubmitted(cleaned)
    setPreselected(null)
  }

  function reset() {
    resetFocus.current = true
    setValues(emptyValues)
    setErrors({})
    setAttempted(false)
    setSubmitted(null)
    setPreselected(null)
  }

  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <div
      className="booking-panel"
      id="booking-form"
      ref={panelRef}
      tabIndex={-1}
      role="region"
      aria-labelledby="booking-heading"
    >
      <p className="sr-only" role="status">
        {preselected ? bookingSection.preselectedNote(serviceLabel(preselected)) : ''}
      </p>
      {submitted ? (
        <div className="booking-confirmation">
          <span className="confirm-icon" aria-hidden="true">
            ✓
          </span>
          <h3 ref={confirmationRef} tabIndex={-1}>
            {confirmation.heading}
          </h3>
          <p className="confirm-message">{confirmation.message}</p>
          <h4 id="confirm-summary-heading">{confirmation.summaryLabel}</h4>
          <dl className="confirm-summary" aria-labelledby="confirm-summary-heading">
            {fieldOrder.map((name) => (
              <div key={name}>
                <dt>{fields[name].label}</dt>
                <dd>
                  {name === 'eventType'
                    ? serviceLabel(submitted[name])
                    : name === 'date'
                      ? formatDate(submitted[name])
                      : submitted[name]}
                </dd>
              </div>
            ))}
          </dl>
          <button type="button" className="button button-outline" onClick={reset}>
            {confirmation.resetLabel}
          </button>
        </div>
      ) : (
        <form ref={formRef} aria-label={bookingSection.formAriaLabel} noValidate onSubmit={onSubmit}>
          <p className="form-note">{bookingSection.requiredNote}</p>
          {preselected && (
            <p className="form-preselected" aria-hidden="true">
              {bookingSection.preselectedNote(serviceLabel(preselected))}
            </p>
          )}
          {attempted && hasErrors && (
            <p className="form-error-summary" role="alert">
              {bookingSection.errorSummary}
            </p>
          )}
          <div className="form-grid">
            {fieldOrder.map((name) => {
              const field = fields[name]
              const id = `booking-${name}`
              const error = errors[name]
              const common = {
                id,
                name,
                value: values[name],
                required: field.required,
                'aria-invalid': error ? true : undefined,
                'aria-describedby': error ? `${id}-error` : undefined,
                onChange: (e: { target: { value: string } }) => update(name, e.target.value),
              }
              const wide = name === 'location' || name === 'message'
              return (
                <div key={name} className={`field${wide ? ' field-wide' : ''}${error ? ' has-error' : ''}`}>
                  <label htmlFor={id}>{field.label}</label>
                  {name === 'eventType' ? (
                    <select
                      {...common}
                      className={[
                        values[name] ? '' : 'is-placeholder',
                        preselected ? 'is-preselected' : '',
                      ].join(' ')}
                    >
                      <option value="" disabled>
                        {field.placeholder}
                      </option>
                      {eventTypeOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : name === 'message' ? (
                    <textarea {...common} rows={5} placeholder={field.placeholder} />
                  ) : name === 'date' ? (
                    <input
                      {...common}
                      type="date"
                      min={localToday()}
                      className={values[name] ? '' : 'is-placeholder'}
                    />
                  ) : (
                    <input
                      {...common}
                      type={name === 'email' ? 'email' : 'text'}
                      placeholder={field.placeholder}
                      autoComplete={name === 'name' ? 'name' : name === 'email' ? 'email' : 'off'}
                    />
                  )}
                  {error && (
                    <p className="field-error" id={`${id}-error`}>
                      {error}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
          <div className="form-footer">
            <p className="form-note">{bookingSection.previewNote}</p>
            <button type="submit" className="button button-gold">
              {bookingSection.submitLabel}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
