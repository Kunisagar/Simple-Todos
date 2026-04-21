import {Component} from 'react'

import './index.css'

class TodoItem extends Component {
  state = {
    editing: false,
    updatedTitle: '',
  }

  handleEdit = () => {
    const {todoDetails} = this.props
    this.setState({editing: true, updatedTitle: todoDetails.title})
  }

  handleSave = () => {
    const {todoDetails} = this.props
    const {updatedTitle} = this.state
    const {updateTodo} = this.props

    if (updatedTitle.trim() === '') return

    updateTodo(todoDetails.id, updatedTitle)
    this.setState({editing: false})
  }

  handleChange = e => {
    this.setState({updatedTitle: e.target.value})
  }

  render() {
    const {todoDetails, deleteTodo, toggleComplete} = this.props
    const {editing, updatedTitle} = this.state
    return (
      <li
        className={todoDetails.completed ? 'todo-item completed' : 'todo-item'}
      >
        {editing ? (
          <div className="edit-container">
            <input
              type="text"
              className="edit-input"
              value={updatedTitle}
              onChange={this.handleChange}
            />
            <button
              onClick={this.handleSave}
              type="button"
              className="save-btn"
            >
              Save
            </button>
          </div>
        ) : (
          <div className="todo-card">
            <div>
              <input
                type="checkbox"
                className="checkbox-input"
                checked={todoDetails.completed}
                onChange={() => toggleComplete(todoDetails.id)}
              />
              <p className="title">{todoDetails.title}</p>
            </div>
            <div className="actions-container">
              <button
                onClick={this.handleEdit}
                type="button"
                className="edit-btn"
              >
                Edit
              </button>

              <button
                onClick={() => deleteTodo(todoDetails.id)}
                type="button"
                className="delete-btn"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </li>
    )
  }
}

export default TodoItem
