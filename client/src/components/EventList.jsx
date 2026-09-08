const API_URL = import.meta.env.VITE_API_URL;

function EventList({
  events,
  attendees,
  onEdit,
  loadEvents
}) {

  const handleDelete = async (event) => {
    const confirmed = window.confirm(
      `Delete ${event.name}?`
    );

    if (!confirmed) {
      return;
    }

    const response = await fetch(
      `${API_URL}/api/events/${event.id}`,
      {
        method: "DELETE"
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(
        data.message ||
        "Unable to delete event."
      );

      return;
    }

    alert("Event deleted successfully.");

    loadEvents();
  };

  const getAttendeeCount = (eventId) => {
    return attendees.filter(
      (attendee) =>
        attendee.event_id === eventId
    ).length;
  };

  return (
    <section className="event-list-section">

      <h2>Manage Events</h2>

      {events.length === 0 ? (

        <p className="empty">
          No events created yet.
        </p>

      ) : (

        <div className="event-list">

          {events.map((event) => (

            <article
              className="event-item"
              key={event.id}
            >

              <div className="event-item-content">

                <h3>
                  {event.name}
                </h3>

                <p>
                  <strong>Type:</strong>{" "}
                  {event.event_type}
                </p>

                <p>
                  <strong>Start:</strong>{" "}
                  {event.start_date}
                </p>

                <p>
                  <strong>End:</strong>{" "}
                  {event.end_date}
                </p>

                <p>
                  <strong>Registered:</strong>{" "}
                  {getAttendeeCount(event.id)}
                </p>

                {event.timeline && (

                  <div className="event-timeline">

                    <strong>Timeline:</strong>

                    <p>
                      {event.timeline}
                    </p>

                  </div>

                )}

              </div>

              <div className="event-actions">

                <button
                  type="button"
                  className="edit-button"
                  onClick={() =>
                    onEdit(event)
                  }
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="delete-button"
                  onClick={() =>
                    handleDelete(event)
                  }
                >
                  Delete
                </button>

              </div>

            </article>

          ))}

        </div>

      )}

    </section>
  );
}

export default EventList;