import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        width: "98%",
        margin: "1%",
        paddingBottom: "1%",
      }}
    >
      <div
        style={{
          marginBottom: "0",
          background:
            "linear-gradient(to bottom, var(--main-green) 0%, var(--main-green) 50%, var(--orange) 50%, var(--orange) 100%)",
          color: "var(--beige)",
          textAlign: "center",
          padding: "5rem 0",
          fontSize: "5rem",
          position: "relative", // REQUIRED for absolute positioning inside
          //height: "12rem",        // add height so the area has space
        }}
      >
        Jute Jeste
        <div
          style={{
            position: "absolute",
            bottom: "1rem", // distance from bottom of the whole block
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: "1rem",
            color: "var(--beige)",
          }}
        >
          Gute Geste mit Dialekt
        </div>
      </div>

      <nav
        style={{
          width: "100%",
          background: "var(--main-green)",
        }}
      >
        <ul
          style={{
            display: "flex",
            justifyContent: "space-around",
            listStyle: "none",
            margin: 0,
            padding: 0,
            color: "var(--beige)",
            fontWeight: "bold",
          }}
        >
          <li>
            <a href="/jute-jeste/philosophie">Philosophie</a>
          </li>
          <li>
            <a href="/jute-jeste/termine">Termine</a>
          </li>
          <li>
            <a href="/jute-jeste/verein">Verein</a>
          </li>

          {/* PDF download link */}
          <li>
            <a href="/jute-jeste/pdfs/mitglied-werden.pdf" download>
              Mitglied werden
            </a>
          </li>
        </ul>
      </nav>

      <section
        className="about-section"
        style={{
          position: "relative",
          background: "var(--beige)",
        }}
      >
        <div className="about-top">
          <img
            src="/jute-jeste/images/example01.png"
            alt="Über uns"
            className="about-image"
          />

          <div className="about-text">
            <h5>ÜBER UNS</h5>
            <p
              style={{
                fontSize: "0.5rem",
                textAlign: "justify", // ← Blocksatz
                textAlignLast: "center",
              }}
            >
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
              nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam
              erat, sed diam voluptua. At vero eos et accusam et justo duo
              dolores et ea rebum. Stet clita kasd gubergren, no sea takimata
              sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit
              amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor
              invidunt ut labore et dolore magna aliquyam erat, sed diam
              voluptua. At vero eos et accusam et justo duo dolores et ea rebum.
              Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum
              dolor sit amet.
            </p>
          </div>
        </div>
      </section>

      <section
        className="about-section"
        style={{
          background:
            "linear-gradient(to bottom, var(--beige) 0%, var(--beige) 50%, var(--main-green) 50%, var(--main-green) 100%)",
          padding: "0rem",
          margin: "0",
          color: "var(--orange)",
          textAlign: "center",
          fontSize: "3rem"
        }}
      >
        <p> PLACEholder </p>
      </section>

      <div style={{background: "var(--main-green)", width:"100%"}}>
        <p
          style={{
            width: "90%",
            margin: "0 auto",
            textAlign: "justify", // ← Blocksatz
            textAlignLast: "center",
            fontSize: "0.9rem",
            color: "var(--beige)",
          }}
        >
          Hier erfährst du alles über anstehende Veranstaltungen und wie du
          daran teilnehmen kannst. Wir freuen uns auf viele schöne Projekte mit
          euch!
        </p>
      </div>

      <div className="people-strip">
        <img src="/jute-jeste/images/example03.jpeg" alt="People illustration" />
      </div>

      <footer className="footer-section">
        <div className="footer-inner">
          {/* Left side: round logo */}
          <div className="footer-logo">
            <img src="/jute-jeste/images/example04.png" alt="Jute Jeste Logo" />
          </div>

          {/* Right side: 3 text columns */}
          <div className="footer-columns">
            <div className="footer-col">
              <h3>Kontakt</h3>
              <p>jute.jeste@gmail.com</p>
              <p>Tel: 0170 1234567</p>

              <h3>Spenden</h3>
              <p>Hier evtl einen Link oder QR einfügen</p>
            </div>

            <div className="footer-col">
              <h3>Social Media</h3>

              <a
                href="https://www.instagram.com/jutejeste"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <img
                  src="/jute-jeste/images/insta_example.avif"
                  alt="Instagram"
                  className="social-icon"
                />
                Instagram
              </a>

              <a
                href=""
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <img
                  src="/jute-jeste/images/facebook_example.png"
                  alt="Meta"
                  className="social-icon"
                />
                Meta
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
