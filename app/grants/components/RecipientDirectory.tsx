"use client";

import { useMemo, useState } from "react";
import recipients from "@/data/recipients.json";

export function RecipientDirectory() {
  const years = useMemo(
    () =>
      Array.from(new Set(recipients.map((entry) => entry.awardYear))).sort(
        (a, b) => b - a
      ),
    []
  );
  const focusAreas = useMemo(
    () =>
      Array.from(new Set(recipients.map((entry) => entry.focusArea))).sort(),
    []
  );
  const locations = useMemo(
    () => Array.from(new Set(recipients.map((entry) => entry.location))).sort(),
    []
  );
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("");
  const [focus, setFocus] = useState("");
  const [location, setLocation] = useState("");

  const filtered = recipients.filter((entry) => {
    const query = search.trim().toLowerCase();
    const searchable = [
      entry.organization,
      entry.project,
      entry.description,
      entry.fundingCategory
    ]
      .join(" ")
      .toLowerCase();
    return (
      (!query || searchable.includes(query)) &&
      (!year || entry.awardYear === Number(year)) &&
      (!focus || entry.focusArea === focus) &&
      (!location || entry.location === location)
    );
  });

  function resetFilters() {
    setSearch("");
    setYear("");
    setFocus("");
    setLocation("");
  }

  return (
    <div>
      <div className="directory-filters" aria-label="Recipient filters">
        <div className="form-field directory-search">
          <label htmlFor="recipient-search">Organization or project</label>
          <input
            id="recipient-search"
            type="search"
            placeholder="Search recipient history"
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
          <label htmlFor="recipient-focus">Focus area</label>
          <select
            id="recipient-focus"
            value={focus}
            onChange={(event) => setFocus(event.target.value)}
          >
            <option value="">All focus areas</option>
            {focusAreas.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="recipient-location">Location</label>
          <select
            id="recipient-location"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          >
            <option value="">All locations</option>
            {locations.map((option) => (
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
                <span>{entry.awardYear}</span>
                <span>{entry.location}</span>
                <span>{entry.fundingCategory}</span>
              </div>
              <h2>{entry.organization}</h2>
              <h3>{entry.project}</h3>
              <p>{entry.description}</p>
              <dl>
                <div>
                  <dt>Focus area</dt>
                  <dd>{entry.focusArea}</dd>
                </div>
                <div>
                  <dt>Records represented</dt>
                  <dd>{entry.recordCount}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      ) : (
        <div className="directory-empty">
          <h2>No entries match those filters.</h2>
          <p>Try another year, location, focus area, or search term.</p>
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
