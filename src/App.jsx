import AppName from "./components/AppName"
import AddTodo from "./components/AddTodo"

import "./App.css";
import Todoitems from "./components/Todoitems";
import { useReducer} from "react";
import Welcome from "./components/Welcome";
import { TodoItemcontext } from "./store/Todo-item-store";

  const todoItemReducer = (currTodoItem, action)=>{
    let newTodoItems = currTodoItem
    if(action.type === "NEW_ITEM"){
        newTodoItems = [
            ...currTodoItem,
            {name: action.payload.itemName, dueDate: action.payload.itemDueDate}
        ]   
    }else if(action.type === "DELETE_ITEM"){
      newTodoItems = currTodoItem.filter((item) =>item.name !== action.payload.itemName)
       
    }
return newTodoItems

  }
function App() {
 
    
    const [todoItems,dispatchTodoItems] = useReducer(todoItemReducer,[])


    const addNewItem = (itemName,itemDueDate)=>{
      const newItemAction = {
        type: "NEW_ITEM",
        payload: {
          itemName,
          itemDueDate,
        }
      }
      dispatchTodoItems(newItemAction)

    }
    const deleteItem =(todoItemName)=>{
      const deleteItemAction = {
        type: "DELETE_ITEM",
        payload: {
          itemName: todoItemName,
        }
      }  
      dispatchTodoItems(deleteItemAction)
    }


  return (
    <TodoItemcontext.Provider 
    value={{
      todoItems: todoItems,
      addNewItem: addNewItem,
      deleteItem: deleteItem,
      }}>
  <center className="todo-container">
    <AppName />
    <AddTodo/>
    <Welcome/>
    <Todoitems></Todoitems>
  </center>
  </TodoItemcontext.Provider>
  );
}

export default App
