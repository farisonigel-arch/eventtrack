import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function EditAttendee({
  attendee,
  onClose,
  loadAttendees
}) {
  const [formData, setFormData] = useState({
    full_name: "",
    age_group: "",
    gender: "",
    group_name: "",
    payment_amount: "",
    payment_status: "Pending",
    attendance_confirmed: false
  });

  useEffect(() => {
    if (attendee) {
      setFormData({
        full_name: attendee.full_name || "",
        age_group: attendee.age_group || "",
        gender: attendee.gender || "",
        group_name: attendee.group_name || "",
        payment_amount:
          attendee.payment_amount || "",
        payment_status:
          attendee.payment_status || "Pending",
        attendance_confirmed:
          Boolean(
            attendee.attendance_confirmed
          )
      });
    }
  }, [attendee]);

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
      payment_amount: Number(
        formData.payment_amount
      ),
      attendance_confirmed:
        formData.attendance_confirmed
          ? 1
          : 0
    };

    const response = await fetch(
      `${API_URL}/api/attendees/${attendee.id}`,
      {
        method: "PUT",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(dataToSend)
      }
    );

    if (!response.ok) {
      alert("Unable to update attendee.");
      return;
    }

    alert("Attendee updated successfully.");

    await loadAttendees();

    onClose();
  };

  if (!attendee) {
    return null;
  }

  return (
    <div className="modal-overlay">

      <div className="modal">

        <div className="modal-header">

          <h2>Edit Attendee</h2>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
          >
            ×
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <label htmlFor="edit_full_name">
            Full Name
          </label>

          <input
            id="edit_full_name"
            type="text"
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            required
          />

          <label htmlFor="edit_age_group">
            Age Group
          </label>

          <select
            id="edit_age_group"
            name="age_group"
            value={formData.age_group}
            onChange={handleChange}
            required
          >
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

          <label htmlFor="edit_gender">
            Gender
          </label>

          <select
            id="edit_gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="Male">
              Male
            </option>

            <option value="Female">
              Female
            </option>
          </select>

          <label htmlFor="edit_group_name">
            Assembly / Company / Group
          </label>

          <input
            id="edit_group_name"
            type="text"
            name="group_name"
            value={formData.group_name}
            onChange={handleChange}
          />

          <label htmlFor="edit_payment_amount">
            Payment Amount
          </label>

          <input
            id="edit_payment_amount"
            type="number"
            name="payment_amount"
            value={formData.payment_amount}
            onChange={handleChange}
            min="0"
            step="0.01"
          />

          <label htmlFor="edit_payment_status">
            Payment Status
          </label>

          <select
            id="edit_payment_status"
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

export default EditAttendee;