import './index.css'

const TodoItem = props => {
  const {todo, deleteUser} = props
  const {id, title} = todo

  const onDelete = () => {
    deleteUser(id)
  }
  return (
    <li className="todo">
      <p className="todo-text">{title}</p>
      <div className="btn-container">
        <button className="delete-btn" type="button" onClick={onDelete}>
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
