import { useState } from "react";
import "./App.css";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaYoutube,
} from "react-icons/fa";

import Login from "./Login";
import Signup from "./Signup";

function App() {

  // =========================
  // USER STATE
  // =========================

  const [user, setUser] = useState(
    localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))
      : null
  );

  // =========================
  // LOGIN / SIGNUP STATE
  // =========================

  const [showLogin, setShowLogin] =
    useState(true);

  // =========================
  // TOOL STATES
  // =========================

  const [url, setUrl] =
    useState("");

  const [result, setResult] =
    useState("");

  const [seoTags, setSeoTags] =
    useState("");

  const [thumbnail, setThumbnail] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // =========================
  // LOGIN PAGE
  // =========================

  if (!user) {

    return showLogin ? (

      <Login
        setUser={(userData) => {

          localStorage.setItem(
            "user",
            JSON.stringify(userData)
          );

          setUser(userData);

        }}

        setShowLogin={setShowLogin}
      />

    ) : (

      <Signup
        setShowLogin={setShowLogin}
      />

    );

  }

  // =========================
  // VALIDATE YOUTUBE URL
  // =========================

  const isValidYoutubeUrl = (url) => {

    return (
      url.includes("youtube.com") ||
      url.includes("youtu.be")
    );

  };

  // =========================
  // COPY TEXT
  // =========================

  const copyText = (text) => {

    navigator.clipboard.writeText(text);

    alert("Copied Successfully!");

  };

  // =========================
  // API CALL FUNCTION
  // =========================

  const callAPI = async (endpoint) => {

    if (!url.trim()) {

      alert("Please enter YouTube URL");

      return;

    }

    if (!isValidYoutubeUrl(url)) {

      alert("Please enter valid YouTube URL");

      return;

    }

    setLoading(true);

    setResult("");

    setThumbnail("");

    try {

      const response = await fetch(
        `http://localhost:8080/api/${endpoint}?url=${encodeURIComponent(url)}`
      );

      const data = await response.text();

      // =====================
      // THUMBNAIL
      // =====================

      if (endpoint === "thumbnail") {

        setThumbnail(data.trim());

      }

      // =====================
      // DOWNLOAD VIDEO
      // =====================

      else if (endpoint === "download") {

        window.open(
          data.trim(),
          "_blank"
        );

      }

      // =====================
      // VIDEO INFO
      // =====================

      else {

        setResult(data);

      }

    }

    catch (err) {

      setResult(
        "Error: " + err.message
      );

    }

    finally {

      setLoading(false);

    }

  };

  // =========================
  // DOWNLOAD THUMBNAIL
  // =========================

  const downloadThumbnail = async () => {

    if (!thumbnail) return;

    try {

      const response =
        await fetch(thumbnail);

      const blob =
        await response.blob();

      const blobUrl =
        window.URL.createObjectURL(blob);

      const a =
        document.createElement("a");

      a.href = blobUrl;

      a.download =
        "thumbnail.jpg";

      a.click();

    }

    catch {

      alert(
        "Thumbnail download failed"
      );

    }

  };

  // =========================
  // GENERATE SEO TAGS
  // =========================

  const generateTags = async () => {

    if (!url.trim()) {

      alert(
        "Please enter YouTube URL or Video Title"
      );

      return;

    }

    setLoading(true);

    setSeoTags("");

    try {

      let title = "";

      // =====================
      // IF YOUTUBE URL
      // =====================

      if (isValidYoutubeUrl(url)) {

        const response1 = await fetch(
          `http://localhost:8080/api/video?url=${encodeURIComponent(url)}`
        );

        const data1 =
          await response1.text();

        // =====================
        // EXTRACT TITLE
        // =====================

        const titleMatch =
          data1.match(
            /🎬 Title:\s*(.*)/
          );

        if (!titleMatch) {

          setSeoTags(
            "Could not extract title"
          );

          setLoading(false);

          return;

        }

        title =
          titleMatch[1].trim();

      }

      // =====================
      // NORMAL TITLE
      // =====================

      else {

        title = url.trim();

      }

      // =====================
      // AI TAG API
      // =====================

      const response2 = await fetch(
        `http://localhost:8080/api/ai-tags?title=${encodeURIComponent(title)}`
      );

      const data2 =
        await response2.text();

      setSeoTags(data2);

    }

    catch (err) {

      setSeoTags(
        "Error: " + err.message
      );

    }

    finally {

      setLoading(false);

    }

  };

  // =========================
  // LOGOUT
  // =========================

  const logout = () => {

    localStorage.removeItem(
      "user"
    );

    setUser(null);

  };

  // =========================
  // MAIN UI
  // =========================

  return (

    <div className="container">

      {/* LOGOUT BUTTON */}

      <button
        className="logout-btn"
        onClick={logout}
      >
        🚪 Logout
      </button>

      {/* NAVBAR */}

      <div className="navbar">

        <div className="logo">

          <FaYoutube
            className="yt-icon"
          />

          <h2>
            YouTube Toolkit
          </h2>

        </div>

      </div>

      {/* MAIN CARD */}

      <div className="card">

        <h1>
          All-in-One Creator Toolkit 🚀
        </h1>

        <p className="subtitle">
          Download videos,
          thumbnails and generate
          SEO friendly tags.
        </p>

        {/* INPUT */}

        <input
          type="text"
          placeholder="Paste YouTube URL or Enter Video Title..."
          value={url}
          onChange={(e) =>
            setUrl(e.target.value)
          }
        />

        {/* BUTTON GROUP */}

        <div className="button-group">

          <button
            onClick={() =>
              callAPI("video")
            }
          >
            📄 Video Info
          </button>

          <button
            onClick={() =>
              callAPI("download")
            }
          >
            ⬇️ Download
          </button>

          <button
            onClick={() =>
              callAPI("thumbnail")
            }
          >
            🖼️ Thumbnail
          </button>

        </div>

        {/* TAG BUTTON */}

        <button
          className="tag-btn"
          onClick={generateTags}
        >
          🏷️ Generate SEO Tags
        </button>

        {/* LOADING */}

        {
          loading && (

            <p className="loader">
              ⏳ Loading...
            </p>

          )
        }

        {/* THUMBNAIL */}

        {
          thumbnail && (

            <div className="thumbnail-box">

              <img
                src={thumbnail}
                alt="thumbnail"
              />

              <button
                onClick={
                  downloadThumbnail
                }
              >
                ⬇️ Download Thumbnail
              </button>

            </div>

          )
        }

        {/* VIDEO RESULT */}

        {
          result && (

            <div className="result-box">

              <textarea
                value={result}
                readOnly
              />

              <button
                onClick={() =>
                  copyText(result)
                }
              >
                📋 Copy
              </button>

            </div>

          )
        }

        {/* SEO TAGS */}

        {
          seoTags && (

            <div className="result-box">

              <textarea
                value={seoTags}
                readOnly
              />

              <button
                onClick={() =>
                  copyText(seoTags)
                }
              >
                📋 Copy Tags
              </button>

            </div>

          )
        }

      </div>

      {/* CONNECT SECTION */}

      <div className="connect-section">

        <h3>
          🤝 Connect With Me
        </h3>

        <div className="social-icons">

          <a
            href="https://github.com/rajagrahari108"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/rajagrahari108/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://instagram.com/rajagrahari108"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram />
          </a>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=raj.agr2002@gmail.com"
            target="_blank"
            rel="noreferrer"
          >
            <FaEnvelope />
          </a>

        </div>

      </div>

      {/* FOOTER */}

      <p className="footer">
        🚀 Made with ❤️ by
        <strong>
          {" "}
          Raj Agrahari
        </strong>
      </p>

    </div>

  );
}

export default App;