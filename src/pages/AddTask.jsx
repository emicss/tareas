import { MyButton } from "../components/MyButton";
import { useNavigate } from "react-router-dom";

export const AddTask = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Agregar Nueva Tarea</h1>
      {/* Aquí irá nuestro formulario en el siguiente paso */}
      <MyButton onClick={() => navigate("/")} color="gray">Volver</MyButton>
    </div>
  );
};