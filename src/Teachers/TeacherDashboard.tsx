import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StudentTable from "./StudentTable";

interface Student {
  name: string;
  progress: number;
  streak: number;
}

interface Question {
  id: number;
  question: string;
  correctAnswer: string;
  options: string[];
}

const studentsData: Student[] = [
  { name: "Juan Pérez", progress: 80, streak: 5 },
  { name: "María Gómez", progress: 60, streak: 3 },
  { name: "Luis Fernández", progress: 40, streak: 2 },
  { name: "Ana Torres", progress: 100, streak: 10 },
];

export default function TeacherDashboard() {
  const [xp, setXp] = useState(500);
  const [activeTab, setActiveTab] = useState<"dashboard" | "students" | "questions">("dashboard");

  const [questions, setQuestions] = useState<Question[]>([
    {
      id: 1,
      question: "¿Cuál es la traducción de 'apple'?",
      correctAnswer: "Manzana",
      options: ["Manzana", "Casa", "Libro", "Perro"],
    },
  ]);

  const [newQuestion, setNewQuestion] = useState("");
  const [newOptions, setNewOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState("");

  const addQuestion = () => {
    if (!newQuestion.trim() || !correctAnswer.trim())
      return alert("Completa todos los campos");
    setQuestions([
      ...questions,
      {
        id: Date.now(),
        question: newQuestion,
        correctAnswer,
        options: newOptions.filter((opt) => opt.trim() !== ""),
      },
    ]);
    setNewQuestion("");
    setNewOptions(["", "", "", ""]);
    setCorrectAnswer("");
  };

  const deleteQuestion = (id: number) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }
        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
          background: linear-gradient(135deg, #f9fafb, #eef2ff);
        }
        header {
          background: linear-gradient(90deg, #3b82f6, #2563eb);
          color: white;
          padding: 1.5rem 1rem;
          font-size: 1.8rem;
          font-weight: bold;
          text-align: center;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }
        nav {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 1rem;
          margin: 1rem 0;
        }
        nav button {
          padding: 0.8rem 1.5rem;
          border-radius: 2rem;
          border: none;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        nav button.active {
          background: linear-gradient(90deg, #2563eb, #3b82f6);
          color: white;
          box-shadow: 0 4px 15px rgba(37,99,235,0.5);
        }
        nav button.inactive {
          background: #e5e7eb;
          color: #1f2937;
          box-shadow: 0 3px 6px rgba(0,0,0,0.1);
        }
        main {
          padding: 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }
        .cards-container {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          justify-content: center;
        }
        .card {
          width: 100%;
          max-width: 220px;
          height: 130px;
          border-radius: 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 1.2rem;
          box-shadow: 0 6px 20px rgba(0,0,0,0.1);
          transition: transform 0.2s;
        }
        .card:hover {
          transform: scale(1.05);
        }
        .xp-card {
          background: linear-gradient(135deg, #60a5fa, #2563eb, #1e40af);
        }
        .students-card {
          background: linear-gradient(135deg, #34d399, #10b981, #059669);
        }
        .form-input {
          width: 90%;
          max-width: 500px;
          padding: 0.8rem;
          border-radius: 0.7rem;
          border: 1px solid #cbd5e1;
          font-size: 1rem;
          outline: none;
          margin-bottom: 0.8rem;
          transition: 0.3s;
          box-shadow: 0 2px 5px rgba(0,0,0,0.05);
        }
        .add-button {
          padding: 0.8rem 2rem;
          border-radius: 2rem;
          background: linear-gradient(90deg, #2563eb, #3b82f6);
          color: white;
          font-weight: bold;
          cursor: pointer;
          border: none;
          box-shadow: 0 6px 20px rgba(37,99,235,0.4);
          margin-top: 0.5rem;
        }
        .question-card {
          background: white;
          padding: 1rem;
          border-radius: 1rem;
          width: 90%;
          max-width: 600px;
          box-shadow: 0 6px 15px rgba(0,0,0,0.1);
          text-align: left;
          margin-bottom: 1rem;
        }
        .delete-button {
          background: linear-gradient(90deg, #ef4444, #dc2626);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 1.5rem;
          border: none;
          cursor: pointer;
          font-weight: bold;
          margin-top: 0.5rem;
          box-shadow: 0 4px 12px rgba(220,38,38,0.4);
        }
        /* Media Queries para móvil */
        @media (max-width: 768px) {
          .cards-container {
            flex-direction: column;
            gap: 1rem;
          }
          nav button {
            flex: 1 1 40%;
          }
        }
        @media (max-width: 480px) {
          header {
            font-size: 1.5rem;
            padding: 1rem;
          }
          nav button {
            font-size: 0.9rem;
            padding: 0.6rem 1rem;
          }
        }
      `}</style>

      <header>🧑‍🏫 Panel del Profesor</header>

      <nav>
        {["dashboard", "students", "questions"].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : "inactive"}
            onClick={() => setActiveTab(tab as any)}
          >
            {tab === "dashboard"
              ? "Inicio"
              : tab === "students"
              ? "Estudiantes"
              : "Preguntas"}
          </button>
        ))}
      </nav>

      <main>
        <AnimatePresence mode="wait">
          {activeTab === "dashboard" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <h2>Bienvenido al Panel de Control</h2>
              <div className="cards-container">
                <div className="card xp-card">
                  <span>XP Total</span>
                  <span>{xp}</span>
                </div>
                <div className="card students-card">
                  <span>Estudiantes</span>
                  <span>{studentsData.length}</span>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "students" && (
            <motion.div
              key="students"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <h2>👩‍🎓 Estudiantes</h2>
              <StudentTable />
            </motion.div>
          )}

          {activeTab === "questions" && (
            <motion.div
              key="questions"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <h2>📝 Gestión de Preguntas</h2>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <input
                  type="text"
                  placeholder="Escribe la pregunta..."
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  className="form-input"
                />
                {newOptions.map((opt, i) => (
                  <input
                    key={i}
                    type="text"
                    placeholder={`Opción ${i + 1}`}
                    value={opt}
                    onChange={(e) => {
                      const updated = [...newOptions];
                      updated[i] = e.target.value;
                      setNewOptions(updated);
                    }}
                    className="form-input"
                  />
                ))}
                <input
                  type="text"
                  placeholder="Respuesta correcta"
                  value={correctAnswer}
                  onChange={(e) => setCorrectAnswer(e.target.value)}
                  className="form-input"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="add-button"
                  onClick={addQuestion}
                >
                  ➕ Agregar Pregunta
                </motion.button>
              </div>

              {questions.map((q) => (
                <motion.div
                  key={q.id}
                  whileHover={{ scale: 1.02 }}
                  className="question-card"
                >
                  <h3>{q.question}</h3>
                  <ul>
                    {q.options.map((opt, i) => (
                      <li key={i}>{opt}</li>
                    ))}
                  </ul>
                  <p>
                    ✅ <strong>Respuesta:</strong> {q.correctAnswer}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => deleteQuestion(q.id)}
                    className="delete-button"
                  >
                    🗑️ Eliminar
                  </motion.button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}
