import { useContext } from "react";
import TodoItems from "./Todoitem";
import { TodoItemcontext } from "../store/Todo-item-store";





const Todoitems = ({}) =>{

  const {todoItems,deleteItem} = useContext(TodoItemcontext)

  return <>
  <div className="item-container">
    {todoItems.map(item =>
    <TodoItems
       key={item.name} 
       todoName={item.name} 
       todoDate={item.dueDate} 
       onDelete={deleteItem}>
    </TodoItems> )}
   
  </div>
  </>

};

export default Todoitems;
