import { useRef } from "react";
import { BiMessageAdd } from "react-icons/bi";
import { TodoItemcontext } from "../store/Todo-item-store";
import { useContext } from "react";


function AddTodo(){
    const {addNewItem} = useContext(TodoItemcontext)
    const todoNameElment = useRef()
    const dueDateElement = useRef()

    const handleAddButtonclick = (event)=>{
      event.preventDefault()
      const todoName = todoNameElment.current.value
      const dueDate = dueDateElement.current.value
      todoNameElment.current.value = ""
      dueDateElement.current.value = ""
      addNewItem(todoName,dueDate)
   
    }

  return <div className="container text-center">
  <div className="row">
    
  </div>
  <form className="row ts-row" onSubmit={handleAddButtonclick}>
  <div className="col-6">
    <input type="text" ref={todoNameElment} placeholder="Enter Todo Here"/>

  </div>
  <div className="col-4">
    <input type="date" ref={dueDateElement}/>
  </div>
  <div className="col-2">
  <button type="submit"  className="btn btn-success ts-button"><BiMessageAdd /></button>
  </div>
</form>
</div>
}

export default AddTodo;