import { useState, useEffect } from "react";
// code working fine 28/08/2025 im about to keep chaging it
export default function ScheduleApp() {
  const [events, setEvents] = useState(
    JSON.parse(localStorage.getItem("scheduleEvents")) || []
  );
  const [form, setForm] = useState({
    day: "All",
    startHour: 0,
    startMinute: 0,
    endHour: 0,
    endMinute: 0,
    title: "",
    desc: "",
    color: "#60a5fa",
  });

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "All"];
  const hourHeight = 48; // 1 hora = 12px → 1px = 5min
  // 1 hora = 24px = 4px = 5min
  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("scheduleEvents");
    if (saved) {
      console.log(saved);
      setEvents(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("scheduleEvents", JSON.stringify(events));
  }, [events]);

  const addEvent = (e) => {
    e.preventDefault();

    const start = form.startHour * 60 + form.startMinute;
    const end = form.endHour * 60 + form.endMinute;

    if (form.day === "All") {
      // Crear para todos los días
      const newEvents = [];
      for (let d = 0; d < 7; d++) {
        if (end >= start) {
          newEvents.push({
            ...form,
            id: Date.now() + d,
            day: d,
            start,
            duration: end - start,
          });
        } else {
          // Cruza medianoche → dividir en dos
          newEvents.push({
            ...form,
            id: Date.now() + d * 10,
            day: d,
            start,
            duration: 24 * 60 - start,
          });
          newEvents.push({
            ...form,
            id: Date.now() + d * 10 + 1,
            day: (d + 1) % 7,
            start: 0,
            duration: end,
          });
        }
      }
      setEvents([...events, ...newEvents]);
    } else {
      const day = Number(form.day);

      if (end >= start) {
        const newEvent = {
          ...form,
          id: Date.now(),
          day,
          start,
          duration: end - start,
        };
        setEvents([...events, newEvent]);
      } else {
        // Cruza medianoche
        const todayEvent = {
          ...form,
          id: Date.now(),
          day,
          start,
          duration: 24 * 60 - start,
        };
        const tomorrowEvent = {
          ...form,
          id: Date.now() + 1,
          day: (day + 1) % 7,
          start: 0,
          duration: end,
        };
        setEvents([...events, todayEvent, tomorrowEvent]);
      }
    }

    // Reset form
    setForm((prev) => ({
      ...prev,
      startHour: 0,
      startMinute: 0,
      endHour: 0,
      endMinute: 0,
      title: "",
      desc: "",
      color: "#60a5fa",
    }));
  };

  const deleteEvent = (id) => {
    console.log(id);
    setEvents(events.filter((ev) => ev.id !== id));
  };

  const editEvent = (id) => {
    const newTitle = prompt("Edit title:");
    if (!newTitle) return;
    setEvents(
      events.map((ev) => (ev.id === id ? { ...ev, title: newTitle } : ev))
    );
  };

  console.log(events);
  return (
    <div className="p-4 flex flex-col items-center">
      <h1 className="text-2xl font-bold text-blue-600 mb-4">Weekly Schedule</h1>

      {/* Form */}
      <form
        onSubmit={addEvent}
        className="flex flex-wrap gap-2 mb-4 bg-white p-4 shadow rounded w-full max-w-4xl items-end justify-center"
      >
        <label className="flex flex-col justify-center items-center">
          Day
          <select
            value={form.day}
            onChange={(e) =>
              setForm({
                ...form,
                day: e.target.value === "All" ? "All" : +e.target.value,
              })
            }
            className="border p-1 rounded"
          >
            {/* formday es 7 aca revisa si d es all lo coloca all pero d es 7 */}
            {days.map((d, i) => (
              <option key={i} value={d == "All" ? "All" : i}>
                {d}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col justify-center items-center">
          Start Hour
          <select
            value={form.startHour}
            onChange={(e) => setForm({ ...form, startHour: +e.target.value })}
            className="border p-1 rounded w-16"
          >
            {Array.from({ length: 24 }, (_, h) => (
              <option key={h} value={h}>
                {h.toString().padStart(2, "0")}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col justify-center items-center">
          Start Minute
          <select
            value={form.startMinute}
            onChange={(e) => setForm({ ...form, startMinute: +e.target.value })}
            className="border p-1 rounded w-16"
          >
            {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map((m) => (
              <option key={m} value={m}>
                {m.toString().padStart(2, "0")}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col justify-center items-center">
          End Hour
          <select
            value={form.endHour}
            onChange={(e) => setForm({ ...form, endHour: +e.target.value })}
            className="border p-1 rounded w-16"
          >
            {Array.from({ length: 24 }, (_, h) => (
              <option key={h} value={h}>
                {h.toString().padStart(2, "0")}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col justify-center items-center">
          End Minute
          <select
            value={form.endMinute}
            onChange={(e) => setForm({ ...form, endMinute: +e.target.value })}
            className="border p-1 rounded w-16"
          >
            {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map((m) => (
              <option key={m} value={m}>
                {m.toString().padStart(2, "0")}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col justify-center items-center">
          Title
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Title"
            className="border p-1 rounded w-28"
          />
        </label>
        {/* <label className="flex flex-col justify-center items-center">
          Description
          <input
            type="text"
            value={form.desc}
            onChange={(e) => setForm({ ...form, desc: e.target.value })}
            placeholder="Description"
            className="border p-1 rounded w-36"
          />
        </label> */}
        <label className="flex flex-col justify-center items-center">
          Color
          <input
            type="color"
            value={form.color}
            onChange={(e) => setForm({ ...form, color: e.target.value })}
            className="border p-1 rounded w-12 h-8"
          />
        </label>
        <button
          type="submit"
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Add
        </button>
      </form>

      {/* Days header */}
      <div className="grid grid-cols-8 w-full max-w-6xl text-center font-semibold mb-2">
        <div className="text-gray-500">Time</div>
        {days.map((d) => d !== "All" && <div key={d}>{d}</div>)}
      </div>

      {/* Schedule grid */}
      <div className="grid grid-cols-8 w-full max-w-6xl border border-gray-300 relative">
        {/* Time column */}
        <div className="flex flex-col">
          {Array.from({ length: 24 }).map((_, h) => (
            <div
              key={h}
              className="flex items-start justify-end pr-2 text-xs text-gray-500 border-t border-gray-200"
              style={{ height: `${hourHeight}px` }}
            >
              {String(h).padStart(2, "0")}:00
            </div>
          ))}
        </div>

        {/* Day columns */}
        {days.map(
          (_, d) =>
            _ !== "All" && (
              <div
                key={d}
                className="border-l border-gray-300 relative"
                style={{ height: `${24 * hourHeight}px` }}
              >
                {events
                  .filter((ev) => ev.day === d)
                  .map((ev) => {
                    const top = (ev.start / 60) * hourHeight;
                    const height = (ev.duration / 60) * hourHeight;
                    return (
                      <div
                        key={ev.id}
                        className="absolute left-1 right-1 rounded-md p-1 text-xs shadow-md cursor-pointer"
                        style={{
                          top,
                          height,
                          backgroundColor: ev.color,
                        }}
                        onClick={() =>
                          window.confirm("Delete this event?") &&
                          deleteEvent(ev.id)
                        }
                      >
                        <strong className="absolute top-[-2px]">
                          {ev.title} {ev.startHour}:
                          {ev.startMinute == "0" ? "00" : ev.startMinute} -{" "}
                          {ev.endHour}:
                          {ev.endMinute == "0" ? "00" : ev.endMinute}
                        </strong>
                        <br />
                        <span className="text-[0.65rem]">{ev.desc}</span>
                      </div>
                    );
                  })}
              </div>
            )
        )}
      </div>
    </div>
  );
}
