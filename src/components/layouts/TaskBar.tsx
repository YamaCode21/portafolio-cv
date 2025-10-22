import { Icon } from '@iconify/react';

const TaskBar = () => {
  return (
    <div className="absolute bottom-0 w-full bg-violet-800 p-3">
      <Icon icon="mdi:code" width="28" height="28" className='text-white' />
    </div>
  )
}

export default TaskBar;