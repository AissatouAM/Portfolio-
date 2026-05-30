import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";
import maphoto from "../assets/images/maphoto.jpeg"

function Home() {
  const navigate = useNavigate();
  const lines = [
    "Etudiante en DUT 2 de Genie Informatique.",
    "Passionnée par le développement web et l'IA.",
    "Je crée des applications modernes avec React.",
    "J'apprends chaque jour de nouvelles technologies."
  ];

  const [visibleLines, setVisibleLines] = useState([]);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {

    const currentLine = lines[lineIndex];

    // 🔥 sécurité anti crash
    if (!currentLine) return;

    const timeout = setTimeout(() => {

      if (charIndex < currentLine.length) {
        setCharIndex((prev) => prev + 1);
      } else {
        setVisibleLines((prev) => [...prev, currentLine]);
        setLineIndex((prev) => prev + 1);
        setCharIndex(0);
      }

    }, 40);

    return () => clearTimeout(timeout);

  }, [charIndex, lineIndex]);

  return (
    <div className="home">

      <h1 className="name">Aissatou Anne Marie Diop</h1>

      <div className="typing-box">

        {visibleLines.map((line, i) => (
          <p key={i} className="line">
            {line}
          </p>
        ))}

        {lineIndex < lines.length && (
          <p className="line-typing">
            {lines[lineIndex]?.substring(0, charIndex)}
          </p>
        )}

      </div>

        {lineIndex === lines.length && (
          <button className="poursuivre"
              onClick={() => navigate("/about")}
            >
              Poursuivre →
            </button>
        )}
        
    </div>
  );
}

export default Home;