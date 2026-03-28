import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { AddTask } from "./pages/AddTask";

function App() {
  // Estado inicial: Intenta leer de LocalStorage, si no, array vacío
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("my_tasks_v1");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // useEffect: Cada vez que 'tasks' cambie, guardamos en LocalStorage
  useEffect(() => {
    localStorage.setItem("my_tasks_v1", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <BrowserRouter>
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        <Routes>
          <Route path="/" element={<Home tasks={tasks} />} />
          <Route path="/agregar" element={<AddTask setTasks={setTasks} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;