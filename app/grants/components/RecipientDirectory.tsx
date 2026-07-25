"use client";

import { useMemo, useState } from "react";
import recipients from "@/data/recipients.json";

export function RecipientDirectory() {
  const years = useMemo(
    () =>
      Array.from(
        new Set(recipients.flatMap((entry) => entry.years))
      ).sort((a, b) => b - a),
    []
  );
  const assistanceTypes = useMemo(
    () =>
      Array.from(
        new Set(
          recipients.flatMap((entry) =>
            entry.assistance.map((item) => item.type)
          )
        )
      ).sort(),
    []
  );
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("");
  const [assistanceType, setAssistanceType] = useState("");

  const filtered = recipients.filter((entry) => {
    const query = search.trim().toLowerCase();
    const searchable = [
      entry.recipientName,
      ...entry.assistance.flatMap((item) => [
        item.type,
        item.period,
        item.description
      ])
    ]
      .join(" ")
      .toLowerCase();
    return (
      (!query || searchable.includes(query)) &&
      (!year || entry.years.includes(Number(year))) &&
      (!assistanceType ||
        entry.assistance.some((item) => item.type === assistanceType))
    );
  });

  function resetFilters() {
    setSearch("");
    setYear("");
    setAssistanceType("");
  }

  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  });

  return (
    <div>
      <div className="directory-filters" aria-label="Recipient filters">
        <div className="form-field directory-search">
          <label htmlFor="recipient-search">Recipient name</label>
          <input
            id="recipient-search"
            type="search"
            placeholder="Search by name or assistance"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="recipient-year">Year</label>
          <select
            id="recipient-year"
            value={year}
            onChange={(event) => setYear(event.target.value)}
          >
            <option value="">All years</option>
            {years.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="recipient-focus">Assistance type</label>
          <select
            id="recipient-focus"
            value={assistanceType}
            onChange={(event) => setAssistanceType(event.target.value)}
          >
            <option value="">All assistance types</option>
            {assistanceTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="directory-results-top">
        <p aria-live="polite">
          Showing {filtered.length} of {recipients.length} entries
        </p>
        <button type="button" onClick={resetFilters}>
          Reset filters
        </button>
      </div>

      {filtered.length ? (
        <div className="recipient-directory">
          {filtered.map((entry) => (
            <article className="recipient-entry" key={entry.id}>
              <div className="recipient-entry-meta">
                <span>{entry.years.join("–")}</span>
                <span>
                  {entry.assistance.length}{" "}
                  {entry.assistance.length === 1 ? "award" : "awards"}
                </span>
              </div>
              <h2>{entry.recipientName}</h2>
              <p className="recipient-total">
                <span>Total received</span>
                <strong>{currency.format(entry.totalAmount)}</strong>
              </p>
              <div className="recipient-awards">
                {entry.assistance.map((item) => (
                  <article key={`${entry.id}-${item.type}`}>
                    <div>
                      <h3>{item.type}</h3>
                      <span>{item.period}</span>
                    </div>
                    <strong>{currency.format(item.amount)}</strong>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="directory-empty">
          <h2>No entries match those filters.</h2>
          <p>Try another name, year, assistance type, or search term.</p>
          <button
            className="button button-outline"
            type="button"
            onClick={resetFilters}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
