import React, { useState } from "react";

function EventPlanner() {
    const [events, setEvents] = useState([]);
    const [eventName, setEventName] = useState("");
    const [eventDate, setEventDate] = useState("");

    function addEvent() {
        if (eventName === "" || eventDate === "") {
            return;
        }

        const newEvent = {
            name: eventName,
            date: eventDate
        };

        setEvents([...events, newEvent]);
        setEventName("");
        setEventDate("");
    }

    function deleteEvent(index) {
        const updatedEvents = events.filter((_, i) => i !== index);
        setEvents(updatedEvents);
    }

    return (
        <div style={styles.container}>
            <h2>Event Planner</h2>

            <input
                type="text"
                placeholder="Event Name"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                style={styles.input}
            />

            <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                style={styles.input}
            />

            <button onClick={addEvent} style={styles.button}>
                Add Event
            </button>

            <ul style={styles.list}>
                {events.map((event, index) => (
                    <li key={index} style={styles.listItem}>
                        {event.name} - {event.date}
                        <button
                            onClick={() => deleteEvent(index)}
                            style={styles.deleteBtn}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

const styles = {
    container: {
        width: "320px",
        margin: "50px auto",
        padding: "20px",
        fontFamily: "Arial",
        border: "1px solid #ccc",
        borderRadius: "6px"
    },
    input: {
        width: "100%",
        padding: "8px",
        marginBottom: "10px"
    },
    button: {
        width: "100%",
        padding: "8px",
        background: "#007bff",
        color: "white",
        border: "none",
        cursor: "pointer"
    },
    list: {
        listStyle: "none",
        padding: 0,
        marginTop: "15px"
    },
    listItem: {
        padding: "8px",
        borderBottom: "1px solid #ddd",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    },
    deleteBtn: {
        background: "red",
        color: "white",
        border: "none",
        padding: "4px 6px",
        cursor: "pointer"
    }
};

export default EventPlanner;
