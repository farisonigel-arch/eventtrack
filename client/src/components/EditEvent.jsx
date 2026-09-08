const API_URL = import.meta.env.VITE_API_URL;

import { useEffect, useState } from "react";

function EditEvent({
  event,
  onClose,
  loadEvents
}) {
  const [formData, setFormData] = useState({
    name: "",
    event_type: "",
    start_date: "",
    end_date: "",
    timeline: ""
  });

  useEffect(() => {
    if (event) {
      setFormData({
        name: event.name || "",
        event_type:
          event.event_type || "",
        start_date:
          event.start_date || "",
        end_date:
          event.end_date || "",
        timeline:
          event.timeline || ""
      });
    }
  }, [event]);

  const handleChange = (inputEvent) => {
    const { name, value } =
      inputEvent.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (
    submitEvent
  ) => {
    submitEvent.preventDefault();

    const response = await fetch(
      `${API_URL}/api/events/${event.id}`,
      {
        method: "PUT",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(formData)
      }
    );

    if (!response.ok) {
      alert("Unable to update event.");
      return;
    }

    alert("Event updated successfully.");

    await loadEvents();

    onClose();
  };

  if (!event) {
    return null;
  }

  return (
    <div className="modal-overlay">

      <div className="modal">

        <div className="modal-header">

          <h2>Edit Event</h2>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
          >
            ×
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <label htmlFor="edit_event_name">
            Event Name
          </label>

          <input
            id="edit_event_name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="edit_event_type">
            Event Type
          </label>

          <select
            id="edit_event_type"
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

          <label htmlFor="edit_start_date">
            Start Date
          </label>

          <input
            id="edit_start_date"
            type="date"
            name="start_date"
            value={formData.start_date}
            onChange={handleChange}
            required
          />

          <label htmlFor="edit_end_date">
            End Date
          </label>

          <input
            id="edit_end_date"
            type="date"
            name="end_date"
            value={formData.end_date}
            onChange={handleChange}
            required
          />

          <label htmlFor="edit_timeline">
            Event Timeline
          </label>

          <textarea
            id="edit_timeline"
            name="timeline"
            value={formData.timeline}
            onChange={handleChange}
            placeholder="Enter the event programme or timeline"
            rows="5"
          />

          <div className="modal-actions">

            <button type="submit">
              Save Changes
            </button>

            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditEvent;