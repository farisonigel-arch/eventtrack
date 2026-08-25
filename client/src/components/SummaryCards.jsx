function SummaryCards({
  events,
  attendees
}) {
  const confirmedAttendees =
    attendees.filter(
      (attendee) =>
        attendee.attendance_confirmed === 1
    ).length;

  const totalPayments =
    attendees.reduce(
      (total, attendee) =>
        total +
        Number(attendee.payment_amount || 0),
      0
    );

  return (
    <section className="summary">

      <div className="summary-card">
        <h3>Total Events</h3>

        <p>
          {events.length}
        </p>
      </div>

      <div className="summary-card">
        <h3>Registered</h3>

        <p>
          {attendees.length}
        </p>
      </div>

      <div className="summary-card">
        <h3>Confirmed</h3>

        <p>
          {confirmedAttendees}
        </p>
      </div>

      <div className="summary-card">
        <h3>Total Payments</h3>

        <p>
          ${totalPayments.toFixed(2)}
        </p>
      </div>

    </section>
  );
}

export default SummaryCards;