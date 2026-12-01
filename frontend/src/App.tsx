import { useState } from 'react'
import './App.css'
import StatCard from './components/StatCard'

type CampusEvent = {
  id: string
  name: string
  date: string
  location: string
  budget: number
}

function App() {
  const [events, setEvents] = useState<CampusEvent[]>([])
  const [showForm, setShowForm] = useState(false)
  const [eventName, setEventName] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [eventLocation, setEventLocation] = useState('')
  const [eventBudget, setEventBudget] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)

  function handleCreateEvent(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const newEvent: CampusEvent = {
      id: editingId ?? crypto.randomUUID(),
      name: eventName,
      date: eventDate,
      location: eventLocation,
      budget: Number(eventBudget)
    }

    if (editingId !== null) {
      setEvents(previousEvents =>
        previousEvents.map(event =>
          event.id === editingId ? newEvent : event
        )
      )
    } else {
      setEvents(previousEvents => [...previousEvents, newEvent])
    }

    resetForm()
  }

  function resetForm() {
    setEventName('')
    setEventDate('')
    setEventLocation('')
    setEventBudget('')
    setEditingId(null)
    setShowForm(false)
  }

  function handleDeleteEvent(id: string) {
    setEvents(previousEvents =>
      previousEvents.filter(event => event.id !== id)
    )
  }

  function handleEditEvent(event: CampusEvent) {
    setEditingId(event.id)
    setEventName(event.name)
    setEventDate(event.date)
    setEventLocation(event.location)
    setEventBudget(event.budget.toString())
    setShowForm(true)
  }


  return (
    <div className="dashboard">
      <h1>CampusQuorum</h1>
      <p>Student leadership, simplified.</p>

      <button
        className="primary-button"
        onClick={() => {
          resetForm()
          setShowForm(true)
        }}
      >
        Create Event
      </button>

      {showForm && (
        <form className="event-form" onSubmit={handleCreateEvent}>
          <h2>{editingId ? 'Edit Event' : 'Create New Event'}</h2>

          <label>Event Name</label>
          <input
            type="text"
            placeholder="Enter event name"
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
            required
          />

          <label>Date</label>
          <input
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            required
          />

          <label>Location</label>
          <input
            type="text"
            placeholder="Enter location"
            value={eventLocation}
            onChange={(e) => setEventLocation(e.target.value)}
            required
          />

          <label>Budget ($)</label>
          <input
            type="number"
            placeholder="Enter budget"
            min="0"
            value={eventBudget}
            onChange={(e) => setEventBudget(e.target.value)}
            required
          />

          <button
            type="button"
            onClick={() => setShowForm(false)}

          ></button>

          <button type="submit" className="primary-button">
            {editingId ? 'Save Changes' : 'Save Event'}
          </button>

          <button type="button" onClick={resetForm}>
            Cancel
          </button>

        </form>
      )}

      <div className="stats-grid">
        <StatCard title="Total Events" value={events.length} />

        <StatCard
          title="Total Budget"
          value={`$${events.reduce((total, event) => total + event.budget, 0).toFixed(2)}`}
        />
        <StatCard title="Total Sponsors" value={12} />
        <StatCard title="Total Attendees" value={150} />
      </div>
      <div className="events-section">
        <h2>Upcoming Events</h2>

        {events.length === 0 && (
          <p>No events created yet.</p>
        )}

        {events.map(event => (
        <div className="event-card" key={event.id}>
          <h3>{event.name}</h3>
          <p>Date: {event.date}</p>
          <p>Location: {event.location}</p>
          <p>Budget: ${event.budget.toFixed(2)}</p>

          <div className="event-actions">
            <button
              className="edit-button"
              onClick={() => handleEditEvent(event)}
            >
              Edit
            </button>

            <button
              className="delete-button"
              onClick={() => handleDeleteEvent(event.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
      </div>

    </div>
  )
}

export default App
