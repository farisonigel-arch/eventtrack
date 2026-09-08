const API_URL = import.meta.env.VITE_API_URL;
function AttendeeList({
  attendees,
  events,
  selectedEventId,
  setSelectedEventId,
  onEdit,
  loadAttendees
}) {
  const selectedEvent = events.find(
    (event) =>
      event.id === Number(selectedEventId)
  );

  const filteredAttendees = selectedEventId
    ? attendees.filter(
        (attendee) =>
          attendee.event_id === Number(selectedEventId)
      )
    : attendees;

  const getGroupHeading = () => {
    if (!selectedEvent) {
      return "Assembly / Group";
    }

    if (
      selectedEvent.event_type ===
      "Church Conference"
    ) {
      return "Assembly";
    }

    if (
      selectedEvent.event_type ===
      "Business Conference"
    ) {
      return "Company / Organization";
    }

    if (
      selectedEvent.event_type ===
      "Seminar"
    ) {
      return "Organization / Group";
    }

    if (
      selectedEvent.event_type ===
      "Workshop"
    ) {
      return "Organization / Group";
    }

    return "Group";
  };

  const handleDelete = async (attendee) => {
   const confirmed = window.confirm(
    `Delete ${attendee.full_name}?`
  );

  if (!confirmed) {
    return;
  }

  const response = await fetch(
    `${API_URL}/api/attendees/${attendee.id}`,
    {
      method: "DELETE"
    }
  );

  if (!response.ok) {
    alert("Unable to delete attendee.");
    return;
  }

  alert("Attendee deleted successfully.");

  loadAttendees();
  };

  return (
    <section className="attendee-section">

      <h2>Registered Attendees</h2>

      <div className="event-filter">

        <label htmlFor="event-filter">
          Select Event
        </label>

        <select
          id="event-filter"
          value={selectedEventId}
          onChange={(event) =>
            setSelectedEventId(
              event.target.value
            )
          }
        >

          <option value="">
            All Events
          </option>

          {events.map((event) => (

            <option
              key={event.id}
              value={event.id}
            >
              {event.name}
            </option>

          ))}

        </select>

      </div>

      {filteredAttendees.length === 0 ? (

        <p className="empty">
          No attendees registered for this event yet.
        </p>

      ) : (

        <div className="table-container">

          <table>

            <thead>

              <tr>
                <th>Name</th>
                <th>Event</th>
                <th>Age Group</th>
                <th>Gender</th>

                <th>
                  {getGroupHeading()}
                </th>

                <th>Payment</th>
                <th>Status</th>
                <th>Confirmed</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredAttendees.map(
                (attendee) => (

                  <tr key={attendee.id}>

                    <td>
                      {attendee.full_name}
                    </td>

                    <td>
                      {attendee.event_name}
                    </td>

                    <td>
                      {attendee.age_group}
                    </td>

                    <td>
                      {attendee.gender}
                    </td>

                    <td>
                      {attendee.group_name}
                    </td>

                    <td>
                      ${Number(
                        attendee.payment_amount || 0
                      ).toFixed(2)}
                    </td>

                    <td>
                      {attendee.payment_status}
                    </td>

                    <td>
                      {attendee.attendance_confirmed
                        ? "Yes"
                        : "No"}
                    </td>

                    <td className="actions">
                      <button
                        type="button"
                        className="edit-button"
                        onClick={() => onEdit(attendee)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() =>
                          handleDelete(attendee)
                        }
                      >
                        Delete
                      </button>
                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      )}

    </section>
  );
}

export default AttendeeList;