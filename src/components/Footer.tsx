export default function Footer() {
  return (
    <footer id="about" className="footer">
      <h3>Internet Movies Rental Company</h3>

      <p>
        Your online destination for movie information and management.
      </p>

      <p>Contact: contact@imrmovies.com</p>
      <p>Calgary, Alberta, Canada</p>

      <p>
        © {new Date().getFullYear()} Internet Movies Rental Company.
        All rights reserved.
      </p>
    </footer>
  );
}