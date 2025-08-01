import { createContext } from "react";

 export const TodoItemcontext = createContext({
      todoItems: [],
      addNewItem: ()=>{},
      deleteItem: ()=>{},
      })