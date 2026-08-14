"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AuthForm() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [isSignUp, setIsSignUp] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setMessage("");
    setLoading(true);

    if (!email.trim()) {
      setMessage(
        "Please enter your email."
      );

      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setMessage(
        "Password must contain at least 6 characters."
      );

      setLoading(false);
      return;
    }

    if (isSignUp) {
      const { error } =
        await supabase.auth.signUp({
          email: email.trim(),
          password,
        });

      if (error) {
        setMessage(error.message);
      } else {
        setMessage(
          "Account created. Check your email if confirmation is required."
        );

        setEmail("");
        setPassword("");
      }
    } else {
      const { error } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (error) {
        setMessage(
          "Invalid email or password."
        );
      }
    }

    setLoading(false);
  }

  return (
    <section className="auth-section">
      <div className="auth-container">
        <p className="eyebrow">
          MEMBER ACCESS
        </p>

        <h2>
          {isSignUp
            ? "Create Account"
            : "Sign In"}
        </h2>

        <p className="auth-description">
          {isSignUp
            ? "Create an account to access the IMR portal."
            : "Sign in to your IMR account."}
        </p>

        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label htmlFor="email">
              Email
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) =>
                setEmail(
                  event.target.value
                )
              }
              placeholder="name@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) =>
                setPassword(
                  event.target.value
                )
              }
              placeholder="Enter your password"
            />
          </div>

          {message && (
            <p className="auth-message">
              {message}
            </p>
          )}

          <button
            className="primary-button auth-button"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isSignUp
                ? "Create Account"
                : "Sign In"}
          </button>
        </form>

        <button
          type="button"
          className="auth-switch"
          onClick={() => {
            setIsSignUp(!isSignUp);
            setMessage("");
          }}
        >
          {isSignUp
            ? "Already have an account? Sign in"
            : "Don't have an account? Create one"}
        </button>
      </div>
    </section>
  );
}