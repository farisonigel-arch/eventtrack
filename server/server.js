const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      event_type TEXT NOT NULL,
      start_date TEXT NOT NULL,
      end_date TEXT NOT NULL,
      timeline TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS attendees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_id INTEGER NOT NULL,
      full_name TEXT NOT NULL,
      age_group TEXT,
      gender TEXT,
      group_name TEXT,
      payment_amount REAL DEFAULT 0,
      payment_status TEXT DEFAULT 'Pending',
      attendance_confirmed INTEGER DEFAULT 0,

      FOREIGN KEY (event_id)
      REFERENCES events(id)
    )
  `);
});

app.post("/api/events", (req, res) => {
  const {
    name,
    event_type,
    start_date,
    end_date,
    timeline
  } = req.body;

  const sql = `
    INSERT INTO events
    (
      name,
      event_type,
      start_date,
      end_date,
      timeline
    )
    VALUES (?, ?, ?, ?, ?)
  `;

  db.run(
    sql,
    [
      name,
      event_type,
      start_date,
      end_date,
      timeline
    ],
    function (error) {
      if (error) {
        return res.status(500).json({
          error: error.message
        });
      }

      res.status(201).json({
        id: this.lastID,
        message: "Event created successfully."
      });
    }
  );
});

app.get("/api/events", (req, res) => {
  db.all(
    "SELECT * FROM events ORDER BY start_date ASC",
    [],
    (error, rows) => {
      if (error) {
        return res.status(500).json({
          error: error.message
        });
      }

      res.json(rows);
    }
  );
});

app.post("/api/attendees", (req, res) => {
  const {
    event_id,
    full_name,
    age_group,
    gender,
    group_name,
    payment_amount,
    payment_status,
    attendance_confirmed
  } = req.body;

  const sql = `
    INSERT INTO attendees
    (
      event_id,
      full_name,
      age_group,
      gender,
      group_name,
      payment_amount,
      payment_status,
      attendance_confirmed
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    sql,
    [
      event_id,
      full_name,
      age_group,
      gender,
      group_name,
      payment_amount,
      payment_status,
      attendance_confirmed
    ],
    function (error) {
      if (error) {
        return res.status(500).json({
          error: error.message
        });
      }

      res.status(201).json({
        id: this.lastID,
        message: "Attendee registered successfully."
      });
    }
  );
});

app.put("/api/attendees/:id", (req, res) => {
  const { id } = req.params;

  const {
    full_name,
    age_group,
    gender,
    group_name,
    payment_amount,
    payment_status,
    attendance_confirmed
  } = req.body;

  const sql = `
    UPDATE attendees
    SET
      full_name = ?,
      age_group = ?,
      gender = ?,
      group_name = ?,
      payment_amount = ?,
      payment_status = ?,
      attendance_confirmed = ?
    WHERE id = ?
  `;

  db.run(
    sql,
    [
      full_name,
      age_group,
      gender,
      group_name,
      payment_amount,
      payment_status,
      attendance_confirmed,
      id
    ],
    function (error) {
      if (error) {
        return res.status(500).json({
          error: error.message
        });
      }

      if (this.changes === 0) {
        return res.status(404).json({
          message: "Attendee not found."
        });
      }

      res.json({
        message: "Attendee updated successfully."
      });
    }
  );
});

app.delete("/api/attendees/:id", (req, res) => {
  const { id } = req.params;

  const sql = `
    DELETE FROM attendees
    WHERE id = ?
  `;

  db.run(sql, [id], function (error) {
    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    if (this.changes === 0) {
      return res.status(404).json({
        message: "Attendee not found."
      });
    }

    res.json({
      message: "Attendee deleted successfully."
    });
  });
});

app.get("/api/attendees", (req, res) => {
  const sql = `
    SELECT
      attendees.*,
      events.name AS event_name,
      events.event_type AS event_type
    FROM attendees
    LEFT JOIN events
    ON attendees.event_id = events.id
    ORDER BY attendees.id DESC
  `;

  db.all(sql, [], (error, rows) => {
    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    res.json(rows);
  });
});

app.put("/api/events/:id", (req, res) => {
  const { id } = req.params;

  const {
    name,
    event_type,
    start_date,
    end_date,
    timeline
  } = req.body;

  const sql = `
    UPDATE events
    SET
      name = ?,
      event_type = ?,
      start_date = ?,
      end_date = ?,
      timeline = ?
    WHERE id = ?
  `;

  db.run(
    sql,
    [
      name,
      event_type,
      start_date,
      end_date,
      timeline,
      id
    ],
    function (error) {
      if (error) {
        return res.status(500).json({
          error: error.message
        });
      }

      if (this.changes === 0) {
        return res.status(404).json({
          message: "Event not found."
        });
      }

      res.json({
        message: "Event updated successfully."
      });
    }
  );
});

app.delete("/api/events/:id", (req, res) => {
  const { id } = req.params;

  const checkSql = `
    SELECT COUNT(*) AS attendee_count
    FROM attendees
    WHERE event_id = ?
  `;

  db.get(
    checkSql,
    [id],
    (checkError, result) => {
      if (checkError) {
        return res.status(500).json({
          error: checkError.message
        });
      }

      if (result.attendee_count > 0) {
        return res.status(400).json({
          message:
            "Cannot delete an event with registered attendees."
        });
      }

      const deleteSql = `
        DELETE FROM events
        WHERE id = ?
      `;

      db.run(
        deleteSql,
        [id],
        function (deleteError) {
          if (deleteError) {
            return res.status(500).json({
              error: deleteError.message
            });
          }

          if (this.changes === 0) {
            return res.status(404).json({
              message: "Event not found."
            });
          }

          res.json({
            message:
              "Event deleted successfully."
          });
        }
      );
    }
  );
});

app.listen(PORT, () => {
  console.log(
    `Server running on http://localhost:${PORT}`
  );
});