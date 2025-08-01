import { AiFillDelete } from "react-icons/ai";

function TodoItems({todoName,todoDate,onDelete}) {

  return <div className="container">
  <div className="row ts-row">
    <div className="col-6">{todoName}</div>
    <div className="col-4">{todoDate}</div>
    <div className="col-2">
    <button type="button" className="btn btn-danger ts-button" 
    onClick={()=>onDelete(todoName)}><AiFillDelete /></button>
    </div>
  </div>
  </div>
}

export default TodoItems;