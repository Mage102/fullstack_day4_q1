import type { ChangeEvent, FormEvent } from 'react'
import type { EventItem } from '../types/types'

interface BookingFormProps {
  events: EventItem[]
  userName: string
  selectedEventId: number
  seatsRequested: string
  errorMessage: string
  onNameChange: (value: string) => void
  onEventChange: (value: number) => void
  onSeatsChange: (value: string) => void
  onSubmit: () => void
}

function BookingForm({
  events,
  userName,
  selectedEventId,
  seatsRequested,
  errorMessage,
  onNameChange,
  onEventChange,
  onSeatsChange,
  onSubmit
}: BookingFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit()
  }

  const handleEventChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onEventChange(Number(event.target.value))
  }

  return (
    <section className="section">
      <div className="section-head">
        <h2>Book Seats</h2>
        <p>Enter your details and confirm your booking.</p>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          <span>Your name</span>
          <input
            type="text"
            value={userName}
            onChange={(event) => onNameChange(event.target.value)}
            placeholder="Enter your name"
          />
        </label>

        <label>
          <span>Select event</span>
          <select value={selectedEventId} onChange={handleEventChange}>
            <option value={0}>Choose an event</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Seats</span>
          <input
            type="number"
            min="1"
            value={seatsRequested}
            onChange={(event) => onSeatsChange(event.target.value)}
            placeholder="Number of seats"
          />
        </label>

        {errorMessage ? <p className="error">{errorMessage}</p> : null}

        <button type="submit">Book Now</button>
      </form>
    </section>
  )
}

export default BookingForm
