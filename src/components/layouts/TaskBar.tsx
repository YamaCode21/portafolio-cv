import { Icon } from '@iconify/react';

const TaskBar = () => {
  return (
    <div className="absolute bottom-0 w-[98%] mb-2 bg-violet-800/50 backdrop-blur-md p-2 rounded-xl">
      <Icon icon="mdi:code" width="40" height="40" className='text-white hover:bg-white/50 p-1 rounded-md transition-all cursor-pointer' />
    </div>
  )
}

export default TaskBar;