import { useState, useRef } from "react";
import { MOVIES } from "../data/movies";
import "../DateModal.css";

// Step 1: Date & Time Picker
function StepDateTime({ onNext }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="modal-step">
      <div className="modal-icon">📅</div>
      <h3 className="modal-title">This friday na plano HAHA?</h3>
      <p className="modal-subtitle">Pick a date and time for our movie 🎬</p>
      <div className="field-group">
        <label>Date</label>
        <input
          type="date"
          min={today}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>
      <div className="field-group">
        <label>Time</label>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>
      <button
        className="modal-btn"
        disabled={!date || !time}
        onClick={() => onNext({ date, time })}
      >
        Next →
      </button>
    </div>
  );
}

// Step 2: Movie Picker
function StepMoviePicker({ onNext, onBack }) {
  const [selected, setSelected] = useState(null);

  return (
    <div className="modal-step">
      <div className="modal-icon">🍿</div>
      <h3 className="modal-title">Pick a movie!</h3>
      <p className="modal-subtitle">Which one do you want to watch?</p>
      <div className="movie-grid">
        {MOVIES.map((movie) => (
          <div
            key={movie.id}
            className={`movie-card ${selected?.id === movie.id ? "selected" : ""}`}
            onClick={() => setSelected(movie)}
          >
            <img src={movie.image} alt={movie.title} />
            <div className="movie-info">
              <span className="movie-title">{movie.title}</span>
              <span className="movie-genre">{movie.genre}</span>
            </div>
            {selected?.id === movie.id && <div className="movie-check">✓</div>}
          </div>
        ))}
      </div>
      <div className="modal-actions">
        <button
          className="modal-btn"
          disabled={!selected}
          onClick={() => onNext(selected)}
        >
          Confirm →
        </button>
      </div>
    </div>
  );
}

// Step 3: Summary
function StepSummary({ dateTime, movie, onClose }) {
  const [downloading, setDownloading] = useState(false);
  const cardRef = useRef(null);

  const formatted = new Date(`${dateTime.date}T${dateTime.time}`).toLocaleString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  // Convert any image src (local bundled or remote) to a base64 data URL
  // so html2canvas can paint it without CORS taint
  const toDataURL = async (src) => {
    try {
      const res = await fetch(src);
      const blob = await res.blob();
      return await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch {
      return null;
    }
  };

  const downloadCard = async () => {
    setDownloading(true);
    try {
      // Dynamically load html2canvas from CDN
      if (!window.html2canvas) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }

      // Convert poster to base64 so canvas can paint it without CORS taint
      const posterDataUrl = await toDataURL(movie.image);
      const posterHtml = posterDataUrl
        ? `<div style="width:100px; height:150px; border-radius:12px; flex-shrink:0; overflow:hidden;">
            <img src="${posterDataUrl}" style="width:100%; height:100%; object-fit:cover; display:block;" />
           </div>`
        : `<div style="width:100px; height:150px; background:#fadadd; border-radius:12px; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:32px;">🎬</div>`;

      // Build an off-screen card element
      const card = document.createElement("div");
      card.style.cssText = `
        position: fixed;
        left: -9999px;
        top: 0;
        width: 480px;
        background: linear-gradient(145deg, #fff0f1 0%, #ffffff 60%, #fff5f7 100%);
        border-radius: 24px;
        padding: 40px 36px 36px;
        font-family: 'Leckerli One', cursive, sans-serif;
        box-shadow: 0 20px 60px rgba(233,77,88,0.2);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0;
      `;

      card.innerHTML = `
        <div style="font-size:48px; margin-bottom:12px;">🎬</div>
        <h2 style="font-size:2rem; color:#e94d58; margin:0 0 4px; text-align:center; font-family:'Leckerli One',cursive,sans-serif; line-height:1.1;">It's a Date! 💕</h2>
        <p style="font-size:13px; color:#bbb; font-family:sans-serif; margin:0 0 24px; text-align:center;">P.S. Ako na sa popcorn mo HAHA 🍿</p>

        <div style="display:flex; gap:20px; background:white; border-radius:18px; padding:20px; width:100%; box-shadow:0 4px 20px rgba(233,77,88,0.1); margin-bottom:24px; box-sizing:border-box;">
          ${posterHtml}
          <div style="display:flex; flex-direction:column; gap:6px; padding-top:4px;">
            <span style="font-size:11px; letter-spacing:0.12em; color:#e94d58; font-family:sans-serif; font-weight:700; text-transform:uppercase;">Now Watching</span>
            <h3 style="font-size:1.15rem; color:#333; margin:0; font-family:'Leckerli One',cursive,sans-serif; line-height:1.2;">${movie.title}</h3>
            ${movie.genre ? `<span style="font-size:12px; color:#aaa; font-family:sans-serif;">${movie.genre}</span>` : ""}
            <div style="display:flex; gap:8px; align-items:flex-start; margin-top:10px;">
              <span style="font-size:16px;">🗓️</span>
              <span style="font-size:12px; color:#555; font-family:sans-serif; line-height:1.5;">${formatted}</span>
            </div>
          </div>
        </div>

        <div style="width:100%; border-top:2px dashed #fadadd; margin-bottom:20px;"></div>
      `;

      document.body.appendChild(card);

      // Let DOM paint before capturing
      await new Promise(r => setTimeout(r, 100));

      const canvas = await window.html2canvas(card, {
        scale: 2,
        useCORS: false,
        allowTaint: false,
        backgroundColor: "#fff0f1",
        logging: false,
      });

      document.body.removeChild(card);

      const link = document.createElement("a");
      link.download = "our-movie-date.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Download failed:", err);
    }
    setDownloading(false);
  };

  return (
    <div className="modal-step summary-step">
      <div className="modal-icon">🎉</div>
      <h3 className="modal-title">It's a date!</h3>
      <p className="modal-subtitle">Here's what we have planned 💕</p>
      <div className="summary-card">
        <img src={movie.image} alt={movie.title} className="summary-poster" />
        <div className="summary-details">
          <h4 className="summary-movie">{movie.title}</h4>
          <span className="summary-genre">{movie.genre}</span>
          <div className="summary-datetime">
            <span>🗓️</span>
            <span>{formatted}</span>
          </div>
        </div>
      </div>
      <button className="modal-btn" onClick={downloadCard} disabled={downloading}>
        {downloading ? "Saving... 🎀" : "Can't wait, Click me! 💖"}
      </button>
    </div>
  );
}

// Main Modal Component
export default function DateModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [dateTime, setDateTime] = useState(null);
  const [movie, setMovie] = useState(null);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        {/* Step indicators */}
        <div className="step-indicators">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`step-dot ${step >= s ? "active" : ""}`} />
          ))}
        </div>

        {step === 1 && (
          <StepDateTime
            onNext={(dt) => { setDateTime(dt); setStep(2); }}
          />
        )}
        {step === 2 && (
          <StepMoviePicker
            onNext={(m) => { setMovie(m); setStep(3); }}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <StepSummary dateTime={dateTime} movie={movie} onClose={onClose} />
        )}
      </div>
    </div>
  );
}