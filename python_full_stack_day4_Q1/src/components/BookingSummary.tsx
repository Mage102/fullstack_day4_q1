import type { Booking, EventItem } from '../types/types'

interface BookingSummaryProps {
  booking: Booking | null
  selectedEvent: EventItem | undefined
}

function BookingSummary({ booking, selectedEvent }: BookingSummaryProps) {
  return (
    <section className="section">
      <div className="section-head">
        <h2>Booking Summary</h2>
        <p>Latest booking and current seat availability.</p>
      </div>

      {booking ? (
        <div className="box">
          <h3>Booking confirmed</h3>
          <p>
            {booking.userName} booked {booking.seatsBooked} seat
            {booking.seatsBooked > 1 ? 's' : ''} for {booking.eventName}.
          </p>
        </div>
      ) : (
        <div className="box">
          <h3>No booking yet</h3>
          <p>Complete the form to see the confirmation here.</p>
        </div>
      )}

      <div className="box">
        <h3>Current availability</h3>
        {selectedEvent ? (
          <p>
            {selectedEvent.name}: <strong>{selectedEvent.seats}</strong> seats left
          </p>
        ) : (
          <p>Select an event to see its seat count.</p>
        )}
      </div>
    </section>
  )
}

export default BookingSummary
