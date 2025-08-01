import styles from "./Wlcome.module.css"
import { TodoItemcontext } from "../store/Todo-item-store"
import { useContext } from "react"


const Welcome = () =>{
  const {todoItems} = useContext(TodoItemcontext)

  return todoItems.length === 0 && <p className={styles.Welcome}>Enjoy your Day</p>
}

export default Welcome;