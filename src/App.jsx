import { useState, useCallback } from "react";
import { handleNoMouseOver } from "./handlers";
import DateModal from "./components/DateModal";
import "./App.css";

export default function App() {
  const [said, setSaid] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const onNoHover = useCallback(handleNoMouseOver, []);

  return (
    <div className="wrapper">
      <h2 className="question">
        {said
          ? "Yeahhhhhhhhhhh! See you soon!! 💕"
          : "Can we watch a movie this week? 🥹"}
      </h2>

      <img
        className="gif"
        alt="gif"
        src={
          said
            ? "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExNnZvaTdhbHZqamlrbGFscWNqY3N1ZjBzODlhZjFpcDE5OW5ucGVkdiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/NWq8IgIaCv2pG15wXp/giphy.gif"
            : "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExcmphMG91eTVldnBwaHRrMGJlN3N5a2F3bDhoa3lvbW41dXV6dmZlciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/992J91cmCd4WYEzgu8/giphy.gif"
        }
      />

      <div className="btn-group">
        {said ? (
          <button className="letsgo-btn" onClick={() => setShowModal(true)}>
            Let's Go! 🎬
          </button>
        ) : (
          <>
            <button className="yes-btn" onClick={() => setSaid(true)}>
              Yes
            </button>
            <button className="no-btn" onMouseOver={onNoHover}>
              No
            </button>
          </>
        )}
      </div>

      {showModal && <DateModal onClose={() => setShowModal(false)} />}
    </div>
  );
}