import { useState } from "react";
import SearchTask from "../../Task/TaskBoard/SearchTask";
import TaskActions from "../../Task/TaskBoard/TaskActions";
import TaskList from "../../Task/TaskBoard/TaskList";
import AddTaskModal from "../Modal/AddTaskModal";
import Notask from "./Notask";



const TaskBoard = () => {
  const defaultTask = 
    {
    'id' : crypto.randomUUID(),
    'title' : 'Learning React',
    'description' : 'i am learning react from sumit bhai using the react documentatin',
    'tags' : ['web', 'react', 'python'],
    'priority' : 'High',
    'isFav' : true,
  }


  const [tasks, setTasks] = useState([defaultTask]);

  const [showAddModal, setShowAddModal] = useState(false)

  const [updateTask,setUpdateTask] = useState(null)

  const handleAddEditTask = (newTask, isAdd) => {
    if(isAdd){
      setTasks([...tasks, newTask])
  } else {
    setTasks(
      tasks.map((task) => {
        if(task.id === newTask.id) {
          return newTask
        }
        return task
      })
    )
  }
    setShowAddModal(false)
  }

  
  // handleEdit has all the tasklists on it, this will be send to AddTaskModal
  const handleEdit = (task) => {
    setUpdateTask(task)
    setShowAddModal(true)
  }

  const handleClose = () => {
    setShowAddModal(false)
    setUpdateTask(null)
  }

  const onDelete = (taskId) => {
    const taskAfterDelete = tasks.filter((task) => task.id !== taskId)
    setTasks(taskAfterDelete)
  }

  const onDeleteAll = () => {
    tasks.length = 0;
    setTasks([...tasks])
  }

  const handleFav = (taskId) => {
    const taskIndex = tasks.findIndex((task) => task.id === taskId)
    const newTask = [...tasks]
    newTask[taskIndex].isFav = !newTask[taskIndex].isFav;
    setTasks(newTask)
  }

  const onSearch = (search) => {
    console.log(search);
    const filtered = tasks.filter((task) => task.title.toLowerCase().includes(search.toLowerCase()));
    setTasks([...filtered])
  }
  return (
    <section className="mb-20" id="tasks">
      { showAddModal && <AddTaskModal handleAddEditTask={handleAddEditTask} updateTask={updateTask} handleClose={handleClose}></AddTaskModal>}
      <div className="container">
        <div className="p-2 flex justify-end">
          <SearchTask onSearch={onSearch}></SearchTask>
        </div>

        <div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
          <TaskActions onAddClick={()=> setShowAddModal(true)} onDeleteAll={onDeleteAll} ></TaskActions>

          {
            tasks.length > 0 ? <TaskList tasks={tasks} handleEdit={handleEdit} onDelete={onDelete} handleFav={handleFav}></TaskList> : <Notask></Notask>
          }
          
        </div>
      </div>
    </section>
  );
};

export default TaskBoard;
