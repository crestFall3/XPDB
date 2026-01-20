import '../styles/footer.css'
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© {new Date().getFullYear()} XPDB • Powered by RAWG API</p>
        <p>Made with Fanta & caffeine</p>
      </div>
    </footer>
  );
}
