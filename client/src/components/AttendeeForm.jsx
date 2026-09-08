import { useState } from "react";
const API_URL = import.meta.env.VITE_API_URL;

function AttendeeForm({
  events,
  loadAttendees
}) {
  const [formData, setFormData] = useState({
    event_id: "",
    full_name: "",
    age_group: "",
    gender: "",
    group_name: "",
    payment_amount: "",
    payment_status: "Pending",
    attendance_confirmed: false
  });

  const selectedEvent = events.find(
    (event) =>
      event.id === Number(formData.event_id)
  );

  const getGroupLabel = () => {
    if (!selectedEvent) {
      return "Assembly / Company / Group";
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

  const handleChange = (event) => {
    const {
      name,
      value,
      type,
      checked
    } = event.target;

    setFormData({
      ...formData,
      [name]:
        type === "checkbox"
          ? checked
          : value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const dataToSend = {
      ...formData,

      payment_amount:
        Number(formData.payment_amount),

      attendance_confirmed:
        formData.attendance_confirmed
          ? 1
          : 0
    };

    await fetch(
      `${API_URL}/api/attendees`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(dataToSend)
      }
    );

    alert("Attendee registered successfully.");

    setFormData({
      event_id: "",
      full_name: "",
      age_group: "",
      gender: "",
      group_name: "",
      payment_amount: "",
      payment_status: "Pending",
      attendance_confirmed: false
    });

    loadAttendees();
  };

  return (
    <section className="card">

      <h2>Register Attendee</h2>

      <form onSubmit={handleSubmit}>

        <label htmlFor="event_id">
          Select Event
        </label>

        <select
          id="event_id"
          name="event_id"
          value={formData.event_id}
          onChange={handleChange}
          required
        >
          <option value="">
            Select Event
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

        {selectedEvent && (
          <div className="selected-event-details">
            <h3>Event Details</h3>

            <p>
              <strong>Event Type:</strong>{" "}
              {selectedEvent.event_type}
            </p>

            <p>
              <strong>Start Date:</strong>{" "}
              {selectedEvent.start_date}
            </p>

            <p>
              <strong>End Date:</strong>{" "}
              {selectedEvent.end_date}
            </p>

            {selectedEvent.timeline && (
              <div className="event-timeline">
                <strong>Timeline:</strong>
                <p>{selectedEvent.timeline}</p>
              </div>
            )}
          </div>
        )}
        
        <label htmlFor="full_name">
          Full Name
        </label>

        <input
          id="full_name"
          type="text"
          name="full_name"
          placeholder="Enter full name"
          value={formData.full_name}
          onChange={handleChange}
          required
        />

        <label htmlFor="age_group">
          Age Group
        </label>

        <select
          id="age_group"
          name="age_group"
          value={formData.age_group}
          onChange={handleChange}
          required
        >
          <option value="">
            Select Age Group
          </option>

          <option value="Child">
            Child
          </option>

          <option value="Youth">
            Youth
          </option>

          <option value="Adult">
            Adult
          </option>

          <option value="Senior">
            Senior
          </option>
        </select>

        <label htmlFor="gender">
          Gender
        </label>

        <select
          id="gender"
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
        >
          <option value="">
            Select Gender
          </option>

          <option value="Male">
            Male
          </option>

          <option value="Female">
            Female
          </option>
        </select>

        <label htmlFor="group_name">
          {getGroupLabel()}
        </label>

        <input
          id="group_name"
          type="text"
          name="group_name"
          placeholder={`Enter ${getGroupLabel()}`}
          value={formData.group_name}
          onChange={handleChange}
        />

        <label htmlFor="payment_amount">
          Payment Amount
        </label>

        <input
          id="payment_amount"
          type="number"
          name="payment_amount"
          placeholder="Enter payment amount"
          value={formData.payment_amount}
          onChange={handleChange}
          min="0"
          step="0.01"
        />

        <label htmlFor="payment_status">
          Payment Status
        </label>

        <select
          id="payment_status"
          name="payment_status"
          value={formData.payment_status}
          onChange={handleChange}
        >
          <option value="Paid">
            Paid
          </option>

          <option value="Partial">
            Partial
          </option>

          <option value="Pending">
            Pending
          </option>
        </select>

        <label className="checkbox-label">

          <input
            type="checkbox"
            name="attendance_confirmed"
            checked={
              formData.attendance_confirmed
            }
            onChange={handleChange}
          />

          Attendance Confirmed

        </label>

        <button type="submit">
          Register Attendee
        </button>

      </form>

    </section>
  );
}

export default AttendeeForm;