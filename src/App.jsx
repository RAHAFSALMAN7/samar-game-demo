// src/App.jsx
import React, { useState } from "react";
import HomeScreen from "./components/HomeScreen";
import PlayerSetup from "./components/PlayerSetup";
import SectionsScreen from "./components/SectionsScreen";
import Gameboard from "./components/Gameboard.tsx";
import InstructionScreen from "./components/InstructionScreen";

const SHOPIFY_CHECKOUT_URL =
  "https://YOUR-STORE.myshopify.com/cart/PRODUCT_ID:1";

const App = () => {
  const [screen, setScreen] = useState("home"); // home → setup → sections → game → instruction
  const [players, setPlayers] = useState([]);
  const [selectedSection, setSelectedSection] = useState(null);

  // 🎯 عداد الجولات
  const [rounds, setRounds] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const handleRoundPlayed = () => {
    if (rounds >= 2) {
      // يعني بعد 3 جولات (0,1,2)
      setIsLocked(true);
    } else {
      setRounds((prev) => prev + 1);
    }
  };

  if (isLocked) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center">
        <h2 className="text-2xl font-bold mb-4">🎁 خلصت الجولات المجانية</h2>
        <p className="text-gray-600 mb-6">
          اشترِ النسخة الكاملة لمتابعة اللعب 🚀
        </p>
        <a
          href={SHOPIFY_CHECKOUT_URL}
          className="bg-black text-white px-8 py-3 rounded-full text-lg font-semibold shadow hover:scale-105 transition"
        >
          اشترِ الآن
        </a>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", padding: 0, margin: 0 }}>
      {/* شاشة البداية */}
      {screen === "home" && <HomeScreen onStart={() => setScreen("setup")} />}

      {/* شاشة إعداد اللاعبين */}
      {screen === "setup" && (
        <PlayerSetup
          onStart={(playersList) => {
            setPlayers(playersList);
            setScreen("sections");
          }}
        />
      )}

      {/* شاشة اختيار السكشنز */}
      {screen === "sections" && (
        <SectionsScreen
          onSelect={(sectionId) => {
            if (sectionId === "instruction") {
              setScreen("instruction");
            } else {
              setSelectedSection(sectionId);
              setScreen("game");
            }
          }}
          onBackHome={() => setScreen("home")}
        />
      )}

      {/* شاشة اللعبة */}
      {screen === "game" && selectedSection && (
        <>
          <p className="text-red-600 font-bold mb-2">
            الجولة الحالية: {rounds + 1} / 3
          </p>
          <Gameboard
            players={players}
            section={selectedSection} // 👈 بدون as any
            onBack={() => setScreen("sections")}
            onRoundPlayed={handleRoundPlayed}
          />
        </>
      )}

      {/* شاشة التعليمات */}
      {screen === "instruction" && (
        <InstructionScreen onBack={() => setScreen("sections")} />
      )}
    </div>
  );
};

export default App;
