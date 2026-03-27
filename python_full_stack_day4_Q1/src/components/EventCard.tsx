import type { EventItem } from '../types/types'

interface EventCardProps {
  event: EventItem
  isSelected: boolean
}

function EventCard({ event, isSelected }: EventCardProps) {
  return (
    <article className="event-card">
      <div>
        <h3>{event.name}</h3>
        <p>{event.seats} seats available</p>
      </div>
      <p>{event.seats === 0 ? 'Full' : 'Open'}</p>
      {isSelected ? <p className="selected-text">Selected</p> : null}
    </article>
  )
}

export default EventCard
