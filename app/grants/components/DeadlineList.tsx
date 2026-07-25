"use client";

type Deadline = {
  id: string;
  cycle: string;
  applicationOpen: string | null;
  applicationClose: string | null;
  decisionDate: string | null;
  fundingStart: string | null;
  fundingEnd: string | null;
  note: string;
};

function parseDate(value: string | null) {
  return value ? new Date(`${value}T12:00:00`) : null;
}

function formatDate(value: string | null) {
  const date = parseDate(value);
  return date
    ? new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
      }).format(date)
    : "To be announced";
}

function formatPeriod(start: string | null, end: string | null) {
  if (!start && !end) return "To be announced";
  if (start && !end) return `Begins ${formatDate(start)}`;
  if (!start && end) return `Through ${formatDate(end)}`;
  return `${formatDate(start)} – ${formatDate(end)}`;
}

function getStatus(deadline: Deadline) {
  const opens = parseDate(deadline.applicationOpen);
  const closes = parseDate(deadline.applicationClose);
  if (!opens) return "Dates pending";

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (today < opens) return "Upcoming";
  if (!closes) return "Open";
  if (today <= closes) return "Open";
  return "Closed";
}

function toCalendarDate(value: string) {
  return value.replaceAll("-", "");
}

function calendarHref(deadline: Deadline) {
  if (!deadline.applicationOpen) return null;
  const end = new Date(
    `${deadline.applicationClose ?? deadline.applicationOpen}T12:00:00`
  );
  end.setDate(end.getDate() + 1);
  const endValue = [
    end.getFullYear(),
    String(end.getMonth() + 1).padStart(2, "0"),
    String(end.getDate()).padStart(2, "0")
  ].join("");
  const description =
    "Moayed Family Foundation individual assistance award application window.";
  const content = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Moayed Family Foundation//Award Calendar//EN",
    "BEGIN:VEVENT",
    `UID:${deadline.id}@moayedfamilyfoundation.org`,
    `DTSTART;VALUE=DATE:${toCalendarDate(deadline.applicationOpen)}`,
    `DTEND;VALUE=DATE:${endValue}`,
    `SUMMARY:${deadline.cycle}`,
    `DESCRIPTION:${description}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  return `data:text/calendar;charset=utf-8,${encodeURIComponent(content)}`;
}

export function DeadlineList({ deadlines }: { deadlines: Deadline[] }) {
  return (
    <div className="deadline-list">
      {deadlines.map((deadline) => {
        const status = getStatus(deadline);
        const calendar = calendarHref(deadline);
        return (
          <article className="deadline-card" key={deadline.id}>
            <div className="deadline-card-top">
              <div>
                <span className="mini-label">Application cycle</span>
                <h3>{deadline.cycle}</h3>
              </div>
              <span
                className={`deadline-status deadline-status-${status
                  .toLowerCase()
                  .replace(" ", "-")}`}
              >
                {status}
              </span>
            </div>
            <dl className="deadline-dates">
              <div>
                <dt>Applications</dt>
                <dd>
                  {formatPeriod(
                    deadline.applicationOpen,
                    deadline.applicationClose
                  )}
                </dd>
              </div>
              <div>
                <dt>Decision notices</dt>
                <dd>{formatDate(deadline.decisionDate)}</dd>
              </div>
              <div>
                <dt>Funding period</dt>
                <dd>
                  {formatPeriod(deadline.fundingStart, deadline.fundingEnd)}
                </dd>
              </div>
            </dl>
            <p>{deadline.note}</p>
            {calendar ? (
              <a
                className="button button-outline button-small"
                href={calendar}
                download={`${deadline.id}.ics`}
              >
                Add to calendar
              </a>
            ) : (
              <span className="calendar-pending">
                Add to calendar will activate when dates are published.
              </span>
            )}
          </article>
        );
      })}
    </div>
  );
}
