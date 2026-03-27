export interface EventItem {
  id: number
  name: string
  seats: number
}

export interface Booking {
  userName: string
  eventId: number
  seatsBooked: number
  eventName: string
}
