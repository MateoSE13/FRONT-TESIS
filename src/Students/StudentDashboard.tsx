import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ===== SIDEBAR =====
const sidebarNavItems = [
  { label: "APRENDER", icon: "🏠", description: "Comienza tus lecciones" },
  { label: "SONIDOS", icon: "👄", description: "Practica pronunciación" },
  { label: "DESAFÍOS", icon: "🏆", description: "Retos diarios" },
  { label: "TIENDA", icon: "🛍️", description: "Compra recompensas" },
  { label: "PERFIL", icon: "👤", description: "Configura tu perfil" },
  { label: "MÁS", icon: "⋯", description: "Opciones adicionales" },
];

// ===== TARJETAS DERECHA =====
const cards = [
  { title: "Compite en Ligas", icon: "🛡️", description: "Completa lecciones y gana puntos" },
  { title: "Desafíos Diarios", icon: "⚡", description: "Gana XP completando retos diarios" },
  { title: "Crea tu Perfil", icon: "👤", description: "Guarda tu progreso y personaliza tu avatar" },
];

// ===== NIVELES =====
const levelsData = [
  { icon: "🍎", title: "Fruits", topic: 0, color: "#FF6B6B" },
  { icon: "✈️", title: "Travel", topic: 1, color: "#4D96FF" },
  { icon: "👕", title: "Clothes", topic: 2, color: "#FFC93C" },
  { icon: "🏡", title: "Home", topic: 3, color: "#6BCB77" },
  { icon: "🍔", title: "Food", topic: 4, color: "#FF9F1C" },
];

// ===== PREGUNTAS (solo ejemplo) =====
const lessonsByTopic = [
  [
    { type: "select", question: "Selecciona la fruta: manzana", options: [{ text: "Manzana", emoji: "🍎" }, { text: "Banana", emoji: "🍌" }, { text: "Uva", emoji: "🍇" }], correct: 0 },
  ],
];

// ===== TARJETAS DE SONIDOS =====
const soundItems = [
  { category: "Letras", items: [{ icon: "🅰️", name: "A" }, { icon: "🅱️", name: "B" }, { icon: "🇨", name: "C" }, { icon: "🇩", name: "D" }, { icon: "🇪", name: "E" }, { icon: "🇫", name: "F" }] },
  { category: "Animales", items: [{ icon: "🐶", name: "Dog" }, { icon: "🐱", name: "Cat" }, { icon: "🐦", name: "Bird" }, { icon: "🦁", name: "Lion" }, { icon: "🐸", name: "Frog" }, { icon: "🐢", name: "Turtle" }] },
  { category: "Frutas", items: [{ icon: "🍎", name: "Apple" }, { icon: "🍌", name: "Banana" }, { icon: "🍓", name: "Strawberry" }, { icon: "🍍", name: "Pineapple" }, { icon: "🥭", name: "Mango" }, { icon: "🍇", name: "Grapes" }] },
  { category: "Comida", items: [{ icon: "🍔", name: "Burger" }, { icon: "🍕", name: "Pizza" }, { icon: "🍣", name: "Sushi" }, { icon: "🌭", name: "Hotdog" }, { icon: "🥗", name: "Salad" }, { icon: "🍩", name: "Donut" }] },
  { category: "Ropa", items: [{ icon: "👕", name: "Shirt" }, { icon: "👖", name: "Pants" }, { icon: "👗", name: "Dress" }, { icon: "🧥", name: "Coat" }, { icon: "👟", name: "Shoes" }, { icon: "🧢", name: "Cap" }] },
  { category: "Colores", items: [{ icon: "🔴", name: "Red" }, { icon: "🔵", name: "Blue" }, { icon: "🟢", name: "Green" }, { icon: "🟡", name: "Yellow" }, { icon: "🟠", name: "Orange" }, { icon: "🟣", name: "Purple" }] },
  { category: "Paisajes", items: [{ icon: "🏖️", name: "Beach" }, { icon: "🏔️", name: "Mountain" }, { icon: "🏜️", name: "Desert" }, { icon: "🌋", name: "Volcano" }, { icon: "🌲", name: "Forest" }, { icon: "🏞️", name: "Park" }] },
];

export default function StudentDashboard() {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("APRENDER");

  const questions = lessonsByTopic[currentLevel];
  const currentQ = questions[questionIndex];

  const startLesson = () => {
    setIsPlaying(true);
    setShowModal(false);
  };

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    const isCorrect = i === currentQ.correct;
    setMessage(isCorrect ? "✅ Correcto!" : "❌ Incorrecto!");
    setTimeout(() => {
      setMessage(null);
      setSelected(null);
    }, 1000);
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    speechSynthesis.speak(utterance);
  };

  return (
    <motion.div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0D0D1A, #1A1A2E)", color: "white", fontFamily: "Poppins, sans-serif", padding: "1rem" }}>
      <div style={{ display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
        {/* ===== SIDEBAR ===== */}
        <aside style={{ display: "flex", flexDirection: "column", gap: "1rem", minWidth: "200px", background: "rgba(255,255,255,0.05)", padding: "1rem", borderRadius: "1rem", backdropFilter: "blur(10px)" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "#00FFC2", marginBottom: "2rem", textAlign: "center" }}>Peek</h1>
          {sidebarNavItems.map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ scale: 1.05 }}
              onClick={() => setActiveSection(item.label)}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "0.5rem",
                borderRadius: "0.75rem",
                cursor: "pointer",
                backgroundColor: activeSection === item.label ? "rgba(0,255,194,0.15)" : "transparent",
              }}
            >
              <span style={{ fontSize: "1.8rem", color: activeSection === item.label ? "#00FFC2" : "#fff" }}>{item.icon}</span>
              <span style={{ fontWeight: 600, color: activeSection === item.label ? "#00FFC2" : "#fff" }}>{item.label}</span>
            </motion.div>
          ))}
        </aside>

        {/* ===== CONTENIDO CENTRAL ===== */}
        <main style={{ flexGrow: 1, display: "flex", flexDirection: "column", alignItems: "center", minWidth: "400px" }}>
          
          {/* ===== APRENDER ===== */}
          {activeSection === "APRENDER" && (
            <>
              <h2 style={{ color: "#00FFC2", fontSize: "1.8rem", marginBottom: "1rem" }}>Tu Camino de Aprendizaje</h2>
              <div style={{ display: "flex", gap: "40px", flexWrap: "wrap", justifyContent: "center" }}>
                {levelsData.map((lvl, idx) => (
                  <motion.div key={idx} whileHover={{ scale: 1.15 }} onClick={() => idx === currentLevel && setShowModal(true)} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <motion.div style={{
                      width: "130px",
                      height: "130px",
                      borderRadius: "50%",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontSize: "3rem",
                      background: idx === currentLevel ? `linear-gradient(145deg, ${lvl.color}, #1cb0f6)` : "#222",
                      border: `4px solid ${lvl.color}`,
                      boxShadow: idx === currentLevel ? "0 0 30px 10px #00FFC2" : "0 0 15px 3px rgba(0,255,194,0.3)",
                      cursor: idx === currentLevel ? "pointer" : "not-allowed",
                    }}>
                      {lvl.icon}
                    </motion.div>
                    <span style={{ marginTop: "8px", fontWeight: "bold" }}>{lvl.title}</span>
                  </motion.div>
                ))}
              </div>
            </>
          )}

          {/* ===== SONIDOS ===== */}
          {activeSection === "SONIDOS" && (
            <div style={{ textAlign: "center", width: "100%" }}>
              <h2 style={{ color: "#00FFC2", fontSize: "1.8rem", marginBottom: "1.5rem" }}>🎧 Práctica de Sonidos</h2>
              {soundItems.map((category, idx) => (
                <div key={idx} style={{ marginBottom: "2.5rem" }}>
                  <h3 style={{ marginBottom: "1rem", color: "#fff", fontSize: "1.3rem", fontWeight: 600 }}>{category.category}</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "2rem", justifyItems: "center" }}>
                    {category.items.map((item, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ scale: 1.2, y: [-5, 0, -5, 0], rotateZ: [0, 5, -5, 0], boxShadow: "0 0 20px #00FFC2, 0 0 40px #1cb0f6, 0 0 60px #00FFC2" }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => speak(item.name)}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "linear-gradient(145deg, #1cb0f6, #00FFC2)",
                          color: "#fff",
                          borderRadius: "2rem",
                          width: "150px",
                          height: "150px",
                          fontWeight: "bold",
                          cursor: "pointer",
                          boxShadow: "0 5px 15px rgba(0,255,194,0.3)",
                          transition: "all 0.3s ease",
                          textAlign: "center",
                          padding: "1rem",
                        }}
                      >
                        <motion.div style={{ fontSize: "3rem", marginBottom: "0.7rem" }}>{item.icon}</motion.div>
                        <p style={{ fontSize: "1rem" }}>{item.name}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ===== DESAFÍOS ===== */}
          {activeSection === "DESAFÍOS" && (
            <div style={{ textAlign: "center", width: "100%" }}>
              <h2 style={{ color: "#00FFC2", marginBottom: "1rem" }}>Desafíos Diarios</h2>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
                {[
                  { icon: "✅", message: "Gana 10 XP completando una lección" },
                  { icon: "⏱️", message: "Juega 10 minutos seguidos" },
                  { icon: "🔥", message: "Mantén tu racha activa" },
                  { icon: "🎯", message: "Alcanza tu objetivo diario" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05, y: -5 }}
                    style={{
                      background: "linear-gradient(135deg, #00FFC2, #1cb0f6)",
                      borderRadius: "1.5rem",
                      padding: "1rem",
                      width: "220px",
                      color: "#000",
                      fontWeight: "bold",
                      textAlign: "center",
                      boxShadow: "0 5px 15px rgba(0,255,194,0.3)",
                      cursor: "pointer",
                    }}
                  >
                    <motion.div style={{ fontSize: "2rem", marginBottom: "0.5rem" }} animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                      {item.icon}
                    </motion.div>
                    <p style={{ fontSize: "0.95rem" }}>{item.message}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* ===== TIENDA (nuevo diseño) ===== */}
          {activeSection === "TIENDA" && (
            <div style={{ backgroundColor: "#0e1a1f", minHeight: "60vh", color: "white", width: "100%", padding: "20px", borderRadius: "1rem" }}>
              <h2 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "25px" }}>Tienda</h2>

              {/* ===== OPCIÓN 1: Recupera tus vidas ===== */}
              <motion.div whileHover={{ scale: 1.02 }} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "#13252d", borderRadius: "12px", padding: "20px", marginBottom: "10px" }}>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <span style={{ fontSize: "45px", marginRight: "15px" }}>❤️</span>
                  <div>
                    <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "4px" }}>Recupera tus vidas</h3>
                    <p style={{ fontSize: "14px", color: "#c8d3d9" }}>Recarga tu set de vidas y aumenta las posibilidades de terminar una lección.</p>
                  </div>
                </div>
                <button style={{ backgroundColor: "transparent", border: "2px solid #2d3d46", color: "#6c7a80", padding: "6px 16px", borderRadius: "8px", fontWeight: "bold", cursor: "not-allowed" }}>COMPLETO</button>
              </motion.div>

              <hr style={{ border: "1px solid #1d2c34", margin: "25px 0" }} />

              <h2 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "20px" }}>Potenciadores</h2>

              {/* ===== OPCIÓN 2: Protector de racha ===== */}
              <motion.div whileHover={{ scale: 1.02 }} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "#13252d", borderRadius: "12px", padding: "20px", marginBottom: "10px" }}>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <span style={{ fontSize: "45px", marginRight: "15px" }}>❄️</span>
                  <div>
                    <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "4px" }}>Protector de racha</h3>
                    <p style={{ fontSize: "14px", color: "#c8d3d9" }}>Te permite mantener tu racha cuando no usas la app por un día.</p>
                  </div>
                </div>
                <button style={{ backgroundColor: "transparent", border: "2px solid #00aaff", color: "#00aaff", padding: "6px 16px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>OBTENER POR 💎 200</button>
              </motion.div>
            </div>
          )}

          {/* ===== PERFIL ===== */}
          {activeSection === "PERFIL" && (
            <div style={{ textAlign: "center" }}>
              <h2 style={{ color: "#00FFC2", marginBottom: "1rem" }}>Tu Perfil</h2>
              <p>👤 Nombre: <strong>Estudiante</strong></p>
              <p>⭐ Nivel: <strong>5</strong></p>
              <p>🔥 Racha: <strong>3 días</strong></p>
              <button style={{ background: "#00FFC2", border: "none", borderRadius: "0.75rem", padding: "0.5rem 1rem", fontWeight: "bold", cursor: "pointer" }}>Editar Perfil</button>
            </div>
          )}

          {/* ===== MÁS ===== */}
          {activeSection === "MÁS" && (
            <div style={{ textAlign: "center" }}>
              <h2 style={{ color: "#00FFC2", marginBottom: "1rem" }}>Más Opciones</h2>
              <p>Configuraciones, soporte, información y más.</p>
            </div>
          )}
        </main>

        {/* ===== TARJETAS DERECHA ===== */}
        <aside style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {cards.map((card, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} style={{ background: "rgba(255,255,255,0.1)", borderRadius: "1rem", padding: "1rem", width: "260px" }}>
              <h3 style={{ fontWeight: "bold" }}>{card.icon} {card.title}</h3>
              <p style={{ color: "#aaa" }}>{card.description}</p>
            </motion.div>
          ))}
        </aside>
      </div>

      {/* ===== MODAL ===== */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ duration: 0.4 }} style={{ background: "#1A1A2E", padding: "2rem", borderRadius: "1rem", width: "400px", textAlign: "center" }}>
              <h3 style={{ color: "#00FFC2", fontSize: "1.5rem" }}>¿Listo para aprender {levelsData[currentLevel].title}?</h3>
              <button onClick={startLesson} style={{ marginTop: "1.5rem", background: "#00FFC2", border: "none", borderRadius: "0.75rem", padding: "0.75rem 1.5rem", fontWeight: "bold", cursor: "pointer" }}>Comenzar</button>
              <button onClick={() => setShowModal(false)} style={{ marginTop: "1rem", background: "transparent", color: "#fff", border: "1px solid #555", borderRadius: "0.75rem", padding: "0.5rem 1rem", cursor: "pointer" }}>Cancelar</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
