import { Icon } from '@iconify/react';

interface IconDesktopProps {
  icon: string;
  label?: string;
  onClick?: () => void;
}

const IconDesktop = ({ icon, label, onClick }: IconDesktopProps) => {
  return (
    <div className="flex flex-col items-center hover:bg-white/50 rounded-md transition-all cursor-pointer p-1" onClick={onClick}>
      <Icon icon={icon} width="60" height="60" />
      <span className='rubik-medium text-white text-shadow-lg'>{label}</span>
    </div>
  )
}

export default IconDesktop;