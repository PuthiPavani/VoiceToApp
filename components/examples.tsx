"use client";

type Example = {
  emoji: string;
  title: string;
  desc: string;
};

const examples: Example[] = [
  {
    emoji: "🏥",
    title: "Hospital Dashboard",
    desc: "Analytics, patients, appointments, reports"
  },
  {
    emoji: "💰",
    title: "Expense Tracker",
    desc: "Income, charts, monthly reports"
  },
  {
    emoji: "📚",
    title: "Study Planner",
    desc: "Tasks, calendar, reminders"
  },
  {
    emoji: "🛒",
    title: "E-Commerce",
    desc: "Products, cart, checkout"
  },
  {
    emoji: "🏫",
    title: "School Management",
    desc: "Students, attendance, results"
  },
  {
    emoji: "🏋️",
    title: "Fitness Tracker",
    desc: "Workout plans and analytics"
  }
];

export default function Examples({
  onSelect,
}: {
  onSelect: (title: string) => void;
}) {
  return (
    <section id="examples" className="examples-section">

      <div className="section-title">

        <span>POPULAR TEMPLATES</span>

        <h2>Start with an AI Example</h2>

        <p>
          One click generates a polished application instantly.
        </p>

      </div>

      <div className="examples-grid">

        {examples.map((item) => (

          <button
            key={item.title}
            className="example-card"
            onClick={() => onSelect(item.title)}
          >
            <div className="example-icon">
              {item.emoji}
            </div>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>

            <span>Generate →</span>

          </button>

        ))}

      </div>

    </section>
  );
}