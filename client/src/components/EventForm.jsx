import { useState } from "react";
const API_URL = import.meta.env.VITE_API_URL;

function EventForm({ loadEvents }) {
  const [formData, setFormData] = useState({
    name: "",
    event_type: "",
    start_date: "",
    end_date: "",
    timeline: ""
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    await fetch(
      `${API_URL}/api/events`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(formData)
      }
    );

    alert("Event created successfully.");

    setFormData({
      name: "",
      event_type: "",
      start_date: "",
      end_date: "",
      timeline: ""
    });

    loadEvents();
  };

  return (
    <section className="card">
      <h2>Create Event</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Event Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <select
          name="event_type"
          value={formData.event_type}
          onChange={handleChange}
          required
        >
          <option value="">
            Select Event Type
          </option>

          <option value="Church Conference">
            Church Conference
          </option>

          <option value="Business Conference">
            Business Conference
          </option>

          <option value="Seminar">
            Seminar
          </option>

          <option value="Workshop">
            Workshop
          </option>

          <option value="Other">
            Other
          </option>
        </select>

        <label>Start Date</label>

        <input
          type="date"
          name="start_date"
          value={formData.start_date}
          onChange={handleChange}
          required
        />

        <label>End Date</label>

        <input
          type="date"
          name="end_date"
          value={formData.end_date}
          onChange={handleChange}
          required
        />

        <textarea
          name="timeline"
          placeholder="Event timeline or programme"
          value={formData.timeline}
          onChange={handleChange}
          rows="5"
        />

        <button type="submit">
          Create Event
        </button>

      </form>
    </section>
  );
}

export default EventForm;