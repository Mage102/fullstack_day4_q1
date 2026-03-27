import { useState } from 'react'
import BookingForm from './components/BookingForm'
import BookingSummary from './components/BookingSummary'
import EventList from './components/EventList'
import type { Booking, EventItem } from './types/types'

const initialEvents: EventItem[] = [
  { id: 1, name: 'React Workshop', seats: 20 },
  { id: 2, name: 'AI Bootcamp', seats: 15 },
  { id: 3, name: 'Cloud Training', seats: 10 }
]

function App() {
  const [events, setEvents] = useState<EventItem[]>(initialEvents)
  const [userName, setUserName] = useState('')
  const [selectedEventId, setSelectedEventId] = useState(0)
  const [seatsRequested, setSeatsRequested] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [latestBooking, setLatestBooking] = useState<Booking | null>(null)

  const selectedEvent = events.find((event) => event.id === selectedEventId)

  const handleBooking = () => {
    const trimmedName = userName.trim()
    const seats = Number(seatsRequested)

    if (!trimmedName || !selectedEventId || !seatsRequested) {
      setErrorMessage('All fields are required')
      return
    }

    if (!Number.isInteger(seats) || seats <= 0) {
      setErrorMessage('Enter a valid seat count')
      return
    }

    if (!selectedEvent) {
      setErrorMessage('Please select an event')
      return
    }

    if (selectedEvent.seats === 0) {
      setErrorMessage('This event is fully booked')
      return
    }

    if (seats > selectedEvent.seats) {
      setErrorMessage('Not enough seats available')
      return
    }

    setEvents((currentEvents) =>
      currentEvents.map((event) =>
        event.id === selectedEventId
          ? { ...event, seats: event.seats - seats }
          : event
      )
    )

    setLatestBooking({
      userName: trimmedName,
      eventId: selectedEvent.id,
      seatsBooked: seats,
      eventName: selectedEvent.name
    })
    setUserName('')
    setSelectedEventId(0)
    setSeatsRequested('')
    setErrorMessage('')
  }

  const summaryEvent =
    events.find((event) => event.id === selectedEventId) ??
    (latestBooking
      ? events.find((event) => event.id === latestBooking.eventId)
      : undefined)

  return (
    <main className="app">
      <h1>Event Booking</h1>
      <EventList events={events} selectedEventId={selectedEventId} />
      <BookingForm
        events={events}
        userName={userName}
        selectedEventId={selectedEventId}
        seatsRequested={seatsRequested}
        errorMessage={errorMessage}
        onNameChange={setUserName}
        onEventChange={setSelectedEventId}
        onSeatsChange={setSeatsRequested}
        onSubmit={handleBooking}
      />
      <BookingSummary booking={latestBooking} selectedEvent={summaryEvent} />
    </main>
  )
}

export default App
