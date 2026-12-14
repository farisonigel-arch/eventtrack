import { useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL;

import EventForm from "./components/EventForm";
import AttendeeForm from "./components/AttendeeForm";
import AttendeeList from "./components/AttendeeList";
import SummaryCards from "./components/SummaryCards";
import EditAttendee from "./components/EditAttendee";
import EventList from "./components/EventList";
import EditEvent from "./components/EditEvent";

function App() {
  const [events, setEvents] = useState([]);
  const [attendees, setAttendees] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState("");
  const [selectedAttendee, setSelectedAttendee] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const loadEvents = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/events`
      );

      if (!response.ok) {
        throw new Error(
          "Unable to load events."
        );
      }

      const data = await response.json();

      setEvents(data);
    } catch (error) {
      console.error(
        "Error loading events:",
        error
      );
    }
  };

  const loadAttendees = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/attendees`
      );

      if (!response.ok) {
        throw new Error(
          "Unable to load attendees."
        );
      }

      const data = await response.json();

      setAttendees(data);
    } catch (error) {
      console.error(
        "Error loading attendees:",
        error
      );
    }
  };

  useEffect(() => {
    let isMounted = true;

    fetch(`${API_URL}/api/events`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load events.");
        }
        return response.json();
      })
      .then((data) => {
        if (isMounted) setEvents(data);
      })
      .catch((error) => {
        console.error("Error loading events:", error);
      });

    fetch(`${API_URL}/api/attendees`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load attendees.");
        }
        return response.json();
      })
      .then((data) => {
        if (isMounted) setAttendees(data);
      })
      .catch((error) => {
        console.error("Error loading attendees:", error);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="app">

      <header className="header">
        <h1>EventTrack</h1>

        <p>
          Simple Event Registration and
          Attendance Tracking
        </p>
      </header>

      <main className="container">

        <SummaryCards
          events={events}
          attendees={attendees}
        />

        <section className="grid">

          <EventForm
            loadEvents={loadEvents}
          />

          <AttendeeForm
            events={events}
            loadAttendees={loadAttendees}
          />

        </section>
        
        <EventList
         events={events}
         attendees={attendees}
         onEdit={setSelectedEvent}
         loadEvents={loadEvents}
        />

        <AttendeeList
          attendees={attendees}
          events={events}
          selectedEventId={selectedEventId}
          setSelectedEventId={setSelectedEventId}
          onEdit={setSelectedAttendee}
          loadAttendees={loadAttendees}
        />

        <EditAttendee
          key={selectedAttendee?.id ?? "no-attendee"}
          attendee={selectedAttendee}
          loadAttendees={loadAttendees}
          onClose={() =>
            setSelectedAttendee(null)
          }
        />

        <EditEvent
          key={selectedEvent?.id ?? "no-event"}
          event={selectedEvent}
          loadEvents={loadEvents}
          onClose={() =>
            setSelectedEvent(null)
         }
        />

      </main>

    </div>
  );
}

export default App;