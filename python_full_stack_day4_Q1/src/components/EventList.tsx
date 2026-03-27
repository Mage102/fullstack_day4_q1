import EventCard from './EventCard'
import type { EventItem } from '../types/types'

interface EventListProps {
  events: EventItem[]
  selectedEventId: number
}

function EventList({ events, selectedEventId }: EventListProps) {
  return (
    <section className="section">
      <div className="section-head">
        <h2>Available Events</h2>
        <p>Choose an event and book seats from the form.</p>
      </div>
      <div className="stack">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            isSelected={event.id === selectedEventId}
          />
        ))}
      </div>
    </section>
  )
}

export default EventList
