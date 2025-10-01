// src/components/Gameboard.tsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CardProps {
  image: string;
}

const Card: React.FC<CardProps> = ({ image }) => {
  const [flipped, setFlipped] = useState(false);

  const flipMap: { [key: string]: string } = {
    "card2.png": "/assets/cards/marawgha/card7.png",
    "card4.png": "/assets/cards/marawgha/card5.png",
    "card8.png": "/assets/cards/marawgha/card3.png",
  };

  const fileName = image.split("/").pop() || "";
  const hasFlip = flipMap[fileName] !== undefined;

  return (
    <div
      style={{
        perspective: "1000px",
        width: "320px",
        height: "420px",
        marginTop: "30px",
      }}
      onClick={() => hasFlip && setFlipped(!flipped)}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transition: "transform 0.8s",
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* الوجه الأمامي */}
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backfaceVisibility: "hidden",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 12px 25px rgba(255,255,255,0.5)",
          }}
        >
          <img
            src={image}
            alt="Card"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        {/* الوجه الخلفي */}
        {hasFlip && (
          <div
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 12px 25px rgba(255,255,255,0.5)",
            }}
          >
            <img
              src={flipMap[fileName]}
              alt="Back"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

interface GameboardProps {
  players: string[];
  section:
    | "mn_al_akher"
    | "khayalak"
    | "min_qalbik"
    | "mood"
    | "waraqak"
    | "instruction"
    | "marawgha";
  onBack: () => void;
  onRoundPlayed: () => void; // ✅ نستدعيها كل جولة
}

const Gameboard: React.FC<GameboardProps> = ({
  players,
  section,
  onBack,
  onRoundPlayed,
}) => {
  const allCards: { [key: string]: string[] } = {
    mn_al_akher: [
      "/assets/cards/mn_al_akher/card1.png",
      "/assets/cards/mn_al_akher/card2000.png",
      "/assets/cards/mn_al_akher/card3.png",
      "/assets/cards/mn_al_akher/card4000.png",
      "/assets/cards/mn_al_akher/card5.png",
      "/assets/cards/mn_al_akher/card6.png",
      "/assets/cards/mn_al_akher/card7.png",
      "/assets/cards/mn_al_akher/card8000.png",
      "/assets/cards/mn_al_akher/card9.png",
      "/assets/cards/mn_al_akher/card10.png",
    ],
    khayalak: [
      "/assets/cards/khayalak/card1.png",
      "/assets/cards/khayalak/card200.png",
      "/assets/cards/khayalak/card3.png",
      "/assets/cards/khayalak/card400.png",
      "/assets/cards/khayalak/card5.png",
      "/assets/cards/khayalak/card6.png",
      "/assets/cards/khayalak/card7.png",
      "/assets/cards/khayalak/card800.png",
      "/assets/cards/khayalak/card9.png",
      "/assets/cards/khayalak/card10.png",
    ],
    min_qalbik: [
      "/assets/cards/min_qalbik/card1.png",
      "/assets/cards/min_qalbik/card20.png",
      "/assets/cards/min_qalbik/card3.png",
      "/assets/cards/min_qalbik/card40.png",
      "/assets/cards/min_qalbik/card5.png",
      "/assets/cards/min_qalbik/card6.png",
      "/assets/cards/min_qalbik/card7.png",
      "/assets/cards/min_qalbik/card80.png",
      "/assets/cards/min_qalbik/card9.png",
      "/assets/cards/min_qalbik/card10.png",
    ],
    mood: [
      "/assets/cards/mood/card1.png",
      "/assets/cards/mood/card20000.png",
      "/assets/cards/mood/card3.png",
      "/assets/cards/mood/card40000.png",
      "/assets/cards/mood/card5.png",
      "/assets/cards/mood/card6.png",
      "/assets/cards/mood/card7.png",
      "/assets/cards/mood/card80000.png",
      "/assets/cards/mood/card9.png",
      "/assets/cards/mood/card10.png",
    ],
    waraqak: [
      "/assets/cards/waraqak/card1.png",
      "/assets/cards/waraqak/card21.png",
      "/assets/cards/waraqak/card3.png",
      "/assets/cards/waraqak/card41.png",
      "/assets/cards/waraqak/card5.png",
      "/assets/cards/waraqak/card6.png",
      "/assets/cards/waraqak/card7.png",
      "/assets/cards/waraqak/card81.png",
      "/assets/cards/waraqak/card9.png",
      "/assets/cards/waraqak/card10.png",
    ],
    instruction: [
      "/assets/cards/instruction/card1.png",
      "/assets/cards/instruction/card2.png",
      "/assets/cards/instruction/card3.png",
      "/assets/cards/instruction/card4.png",
    ],
    marawgha: [
      "/assets/cards/marawgha/card1.png",
      "/assets/cards/marawgha/card2.png",
      "/assets/cards/marawgha/card3.png",
      "/assets/cards/marawgha/card4.png",
      "/assets/cards/marawgha/card5.png",
      "/assets/cards/marawgha/card6.png",
      "/assets/cards/marawgha/card7.png",
      "/assets/cards/marawgha/card8.png",
    ],
  };

  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [remainingCards, setRemainingCards] = useState<string[]>(
    allCards[section]
  );
  const [displayedCard, setDisplayedCard] = useState<string | null>(null);

  useEffect(() => {
    if (remainingCards.length > 0 && !displayedCard) drawCard();
  }, []);

  const drawCard = () => {
    if (remainingCards.length === 0) {
      return;
    }
    const randomIndex = Math.floor(Math.random() * remainingCards.length);
    const selectedCard = remainingCards[randomIndex];
    const newCards = [...remainingCards];
    newCards.splice(randomIndex, 1);
    setRemainingCards(newCards);
    setDisplayedCard(selectedCard);
  };

  const nextTurn = () => {
    drawCard();
    setCurrentPlayerIndex((currentPlayerIndex + 1) % players.length);
    onRoundPlayed(); // ✅ كل مرة يحسب جولة
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "#f4eddf",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "30px 20px",
      }}
    >
      <button onClick={onBack}>🔙 رجوع للسكشنز</button>

      <p style={{ marginBottom: "20px", fontSize: "1rem", color: "#4f0000" }}>
        الكروت المتبقية: {remainingCards.length}
      </p>

      <AnimatePresence mode="wait">
        {displayedCard ? (
          <motion.div
            key={displayedCard}
            initial={{ opacity: 0, y: -50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.8 }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: "center" }}
          >
            <Card image={displayedCard} />
          </motion.div>
        ) : (
          <p>اضغط التالي لسحب كرت 🎴</p>
        )}
      </AnimatePresence>

      <button
        onClick={nextTurn}
        style={{
          marginTop: "15px",
          padding: "12px 28px",
          fontSize: "1.3rem",
          borderRadius: "12px",
          border: "none",
          backgroundColor: "#002A4f",
          color: "#EBEBDF",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        التالي ▶️
      </button>
    </div>
  );
};

export default Gameboard;
