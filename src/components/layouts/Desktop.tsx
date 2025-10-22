import TaskBar from "./TaskBar";
import fondo from "../../assets/fondo_capibara.jpeg"

const Desktop = () => {
  return (
    <div>
      <img src={fondo} alt="" />

      <TaskBar />
    </div>
  );
};

export default Desktop;
