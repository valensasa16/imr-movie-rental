"use client";

import { useState } from "react";

interface MovieFormProps {
  onAddMovie: (
    title: string,
    actors: string,
    releaseYear: number
  ) => Promise<void>;
}

export default function MovieForm({
  onAddMovie,
}: MovieFormProps) {
  const [title, setTitle] = useState("");
  const [actors, setActors] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");

    const year = Number(releaseYear);
    const currentYear = new Date().getFullYear();

    if (!title.trim()) {
      setError("Movie title is required.");
      return;
    }

    if (!actors.trim()) {
      setError("At least one actor is required.");
      return;
    }

    if (
      !releaseYear ||
      Number.isNaN(year) ||
      year < 1888 ||
      year > currentYear + 5
    ) {
      setError("Please enter a valid release year.");
      return;
    }

    await onAddMovie(
      title.trim(),
      actors.trim(),
      year
    );

    setTitle("");
    setActors("");
    setReleaseYear("");
  }

  return (
    <section className="form-section">
      <h2>Add Movie</h2>

      <form
        className="movie-form"
        onSubmit={handleSubmit}
      >
        <div className="form-group">
          <label htmlFor="title">
            Movie Title
          </label>

          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) =>
              setTitle(event.target.value)
            }
            placeholder="Enter movie title"
          />
        </div>

        <div className="form-group">
          <label htmlFor="actors">
            Actors
          </label>

          <input
            id="actors"
            type="text"
            value={actors}
            onChange={(event) =>
              setActors(event.target.value)
            }
            placeholder="Actor 1, Actor 2, Actor 3"
          />
        </div>

        <div className="form-group">
          <label htmlFor="releaseYear">
            Release Year
          </label>

          <input
            id="releaseYear"
            type="number"
            value={releaseYear}
            onChange={(event) =>
              setReleaseYear(event.target.value)
            }
            placeholder="2026"
          />
        </div>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <button
          className="primary-button"
          type="submit"
        >
          Add Movie
        </button>
      </form>
    </section>
  );
}