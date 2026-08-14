"use client";

import { useState } from "react";
import { Movie } from "@/types/Movie";

interface MovieListProps {
  movies: Movie[];
  isAdmin: boolean;

  onDeleteMovie: (
    id: number
  ) => Promise<void>;

  onUpdateMovie: (
    id: number,
    title: string,
    actors: string,
    releaseYear: number
  ) => Promise<void>;
}

export default function MovieList({
  movies,
  isAdmin,
  onDeleteMovie,
  onUpdateMovie,
}: MovieListProps) {
  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [editTitle, setEditTitle] =
    useState("");

  const [editActors, setEditActors] =
    useState("");

  const [editYear, setEditYear] =
    useState("");

  function startEditing(
    movie: Movie
  ) {
    setEditingId(movie.id);

    setEditTitle(
      movie.title
    );

    setEditActors(
      movie.actors
    );

    setEditYear(
      movie.release_year.toString()
    );
  }

  function cancelEditing() {
    setEditingId(null);
  }

  async function saveMovie(
    id: number
  ) {
    const year =
      Number(editYear);

    const currentYear =
      new Date().getFullYear();

    if (!editTitle.trim()) {
      alert(
        "Movie title is required."
      );

      return;
    }

    if (!editActors.trim()) {
      alert(
        "Actors are required."
      );

      return;
    }

    if (
      Number.isNaN(year) ||
      year < 1888 ||
      year > currentYear + 5
    ) {
      alert(
        "Please enter a valid release year."
      );

      return;
    }

    await onUpdateMovie(
      id,
      editTitle.trim(),
      editActors.trim(),
      year
    );

    setEditingId(null);
  }

  if (movies.length === 0) {
    return (
      <section
        id="movies"
        className="movies-section"
      >
        <p className="eyebrow">
          IMR COLLECTION
        </p>

        <h2>
          Movies
        </h2>

        <p className="empty-message">
          No movies are currently available.
        </p>
      </section>
    );
  }

  return (
    <section
      id="movies"
      className="movies-section"
    >
      <div className="section-heading">
        <p className="eyebrow">
          IMR COLLECTION
        </p>

        <h2>
          Movies
        </h2>

        <p>
          Explore the Internet Movies
          Rental Company collection.
        </p>
      </div>

      <div className="movie-grid">
        {movies.map((movie) => (
          <article
            className="movie-card"
            key={movie.id}
          >
            {editingId ===
              movie.id &&
            isAdmin ? (
              <>
                <label className="edit-label">
                  Title
                </label>

                <input
                  className="edit-input"
                  value={editTitle}
                  onChange={(event) =>
                    setEditTitle(
                      event.target.value
                    )
                  }
                />

                <label className="edit-label">
                  Actors
                </label>

                <input
                  className="edit-input"
                  value={editActors}
                  onChange={(event) =>
                    setEditActors(
                      event.target.value
                    )
                  }
                />

                <label className="edit-label">
                  Release Year
                </label>

                <input
                  className="edit-input"
                  type="number"
                  value={editYear}
                  onChange={(event) =>
                    setEditYear(
                      event.target.value
                    )
                  }
                />

                <div className="card-actions">
                  <button
                    className="primary-button"
                    onClick={() =>
                      saveMovie(
                        movie.id
                      )
                    }
                  >
                    Save
                  </button>

                  <button
                    className="secondary-button"
                    onClick={
                      cancelEditing
                    }
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="movie-year">
                  {
                    movie.release_year
                  }
                </p>

                <h3>
                  {movie.title}
                </h3>

                <p className="actors-label">
                  Starring
                </p>

                <p className="actors">
                  {movie.actors}
                </p>

                {isAdmin && (
                  <div className="card-actions">
                    <button
                      className="secondary-button"
                      onClick={() =>
                        startEditing(
                          movie
                        )
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => {
                        const confirmed =
                          window.confirm(
                            `Are you sure you want to delete "${movie.title}"?`
                          );

                        if (
                          confirmed
                        ) {
                          onDeleteMovie(
                            movie.id
                          );
                        }
                      }}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}