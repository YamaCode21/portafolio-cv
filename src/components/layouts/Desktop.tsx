import TaskBar from "./TaskBar";
import fondo from "../../assets/fondo_cielo.jpg"
import IconDesktop from '../ui/IconDesktop';

const Desktop = () => {
  return (
    <div className="w-screen h-screen bg-cover bg-center bg-no-repeat flex justify-center" style={{ backgroundImage: `url(${fondo})`}}>
      <div className="w-full flex p-5 gap-5">
        <div className="flex flex-col gap-5 w-[100px]">
          <IconDesktop icon="emojione-v1:open-folder" label="Experiencia" />
          <IconDesktop icon="flat-color-icons:diploma-1" label="Educación" />
          <IconDesktop icon="material-icon-theme:pdf" label="CV" />
        </div>
        <div className="flex flex-col gap-5 w-[100px]">
          <IconDesktop icon="skill-icons:github-dark" label="GitHub" />
          <IconDesktop icon="skill-icons:gmail-light" label="Correo" />
          <IconDesktop icon="noto-v1:briefcase" label="Proyectos" />
        </div>
      </div>
      <TaskBar />
    </div>
  );
};

export default Desktop;
