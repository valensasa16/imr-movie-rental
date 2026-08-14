"use client";

/*
Name: Valentina Gil
Date: August 2026
Program Description: This application is a movie database management
portal for the Internet Movies Rental Company. The application receives
user authentication information and movie data as input. It processes
authentication, authorization, validation and database operations using
Next.js and Supabase. Movie information including titles, actors and
release years is retrieved and displayed to users. Administrators can
add, edit and delete movie records while regular users have read-only
access to the movie collection.
*/

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import type { User } from
  "@supabase/supabase-js";

import AuthForm from
  "@/components/AuthForm";

import Footer from
  "@/components/Footer";

import MovieForm from
  "@/components/MovieForm";

import MovieList from
  "@/components/MovieList";

import Navbar from
  "@/components/Navbar";

import { supabase } from
  "@/lib/supabase";

import { Movie } from
  "@/types/Movie";

export default function Home() {
  const [movies, setMovies] =
    useState<Movie[]>([]);

  const [user, setUser] =
    useState<User | null>(
      null
    );

  const [isAdmin, setIsAdmin] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  const [
    authLoading,
    setAuthLoading,
  ] = useState(true);

  const [
    errorMessage,
    setErrorMessage,
  ] = useState("");


  /*
   * Loads all movies from
   * the Supabase database.
   */
  const fetchMovies =
    useCallback(
      async () => {
        setLoading(true);

        const {
          data,
          error,
        } = await supabase
          .from("movies")
          .select("*")
          .order(
            "release_year",
            {
              ascending: false,
            }
          );

        if (error) {
          console.error(
            "Error loading movies:",
            error
          );

          setErrorMessage(
            "Unable to load the movie collection."
          );
        } else {
          setMovies(
            data ?? []
          );
        }

        setLoading(false);
      },
      []
    );


  /*
   * Retrieves the role for
   * the authenticated user.
   */
  const checkUserRole =
    useCallback(
      async (
        currentUser: User
      ) => {
        const {
          data,
          error,
        } = await supabase
          .from("profiles")
          .select("role")
          .eq(
            "id",
            currentUser.id
          )
          .single();

        if (error) {
          console.error(
            "Unable to load role:",
            error
          );

          setIsAdmin(false);

          return;
        }

        setIsAdmin(
          data?.role ===
            "admin"
        );
      },
      []
    );


  /*
   * Checks whether a user
   * already has an active
   * Supabase session.
   */
  useEffect(() => {
    async function loadUser() {
      const {
        data,
      } =
        await supabase.auth.getUser();

      const currentUser =
        data.user;

      setUser(
        currentUser
      );

      if (currentUser) {
        await checkUserRole(
          currentUser
        );
      } else {
        setIsAdmin(false);
      }

      setAuthLoading(
        false
      );
    }

    loadUser();


    /*
     * Watches login and
     * logout changes.
     */
    const {
      data: {
        subscription,
      },
    } =
      supabase.auth.onAuthStateChange(
        (
          _event,
          session
        ) => {
          const currentUser =
            session?.user ??
            null;

          setUser(
            currentUser
          );

          if (
            currentUser
          ) {
            setTimeout(
              () => {
                checkUserRole(
                  currentUser
                );
              },
              0
            );
          } else {
            setIsAdmin(
              false
            );
          }
        }
      );

    return () => {
      subscription.unsubscribe();
    };
  }, [checkUserRole]);


  /*
   * Loads movies when
   * the application opens.
   */
  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);


  /*
   * Adds a movie.
   * Supabase RLS allows
   * this operation only
   * for administrators.
   */
  async function addMovie(
    title: string,
    actors: string,
    releaseYear: number
  ) {
    setErrorMessage("");

    const { error } =
      await supabase
        .from("movies")
        .insert({
          title,
          actors,
          release_year:
            releaseYear,
        });

    if (error) {
      console.error(
        "Error adding movie:",
        error
      );

      setErrorMessage(
        "Movie could not be added."
      );

      return;
    }

    await fetchMovies();
  }


  /*
   * Updates a movie.
   */
  async function updateMovie(
    id: number,
    title: string,
    actors: string,
    releaseYear: number
  ) {
    setErrorMessage("");

    const { error } =
      await supabase
        .from("movies")
        .update({
          title,
          actors,
          release_year:
            releaseYear,
        })
        .eq(
          "id",
          id
        );

    if (error) {
      console.error(
        "Error updating movie:",
        error
      );

      setErrorMessage(
        "Movie could not be updated."
      );

      return;
    }

    await fetchMovies();
  }


  /*
   * Deletes a movie.
   */
  async function deleteMovie(
    id: number
  ) {
    setErrorMessage("");

    const { error } =
      await supabase
        .from("movies")
        .delete()
        .eq(
          "id",
          id
        );

    if (error) {
      console.error(
        "Error deleting movie:",
        error
      );

      setErrorMessage(
        "Movie could not be deleted."
      );

      return;
    }

    await fetchMovies();
  }


  /*
   * Signs the current
   * user out.
   */
  async function logout() {
    await supabase.auth.signOut();

    setUser(null);
    setIsAdmin(false);
  }


  return (
    <>
      <Navbar
        userEmail={
          user?.email
        }
        isAdmin={
          isAdmin
        }
        onLogout={
          logout
        }
      />

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">
              INTERNET MOVIES RENTAL
            </p>

            <h1>
              Discover. Manage.
              <br />
              Enjoy Movies.
            </h1>

            <p className="hero-description">
              Manage the IMR movie
              catalogue from one simple
              and modern platform.
            </p>

            <a
              className="hero-button"
              href="#movies"
            >
              Browse Movies
            </a>
          </div>
        </section>


        {!authLoading &&
          !user && (
            <AuthForm />
          )}


        {!authLoading &&
          user && (
            <section className="account-banner">
              <p>
                Signed in as{" "}
                <strong>
                  {user.email}
                </strong>
              </p>

              <span
                className={
                  isAdmin
                    ? "role-badge admin-badge"
                    : "role-badge"
                }
              >
                {isAdmin
                  ? "Administrator"
                  : "User"}
              </span>
            </section>
          )}


        {errorMessage && (
          <p className="error-message">
            {
              errorMessage
            }
          </p>
        )}


        {loading ? (
          <p className="loading">
            Loading movies...
          </p>
        ) : (
          <MovieList
            movies={
              movies
            }
            isAdmin={
              isAdmin
            }
            onDeleteMovie={
              deleteMovie
            }
            onUpdateMovie={
              updateMovie
            }
          />
        )}


        {isAdmin && (
          <MovieForm
            onAddMovie={
              addMovie
            }
          />
        )}
      </main>

      <Footer />
    </>
  );
}