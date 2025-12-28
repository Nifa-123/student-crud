import React, { useEffect, useState } from "react";
import { createTodo, deleteTodo, editTodo, getTodo } from "../services/AllApi";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

const Todo = () => {
  const [inputval, setInputVal] = useState("");
  const [todoData, setTodoData] = useState([]);
  const [editData, setEditData] = useState({});

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  useEffect(() => {
    loadTodos();
  }, []);

  const createClick = async () => {
    let reqbody = {
      todo: inputval,
    };
    let apiResponse = await createTodo(reqbody);
    console.log(apiResponse);
    loadTodos();
  };

  const loadTodos = async () => {
    let apiResponse = await getTodo();
    console.log(apiResponse.data);
    setTodoData(apiResponse.data);
  };

  const ondeleteClick = async (id) => {
    let apiResponse = await deleteTodo(id);
    console.log(apiResponse);
    loadTodos();
  };

  const onEditClick = (data) => {
    console.log(data);
    setEditData(data);
    setShow(true);
  };

  const onEditsaveClick = async () => {
    let reqbody = {
      todo: editData.todo
    };
    let apiResponse = await editTodo(editData.id,reqbody);
    console.log(apiResponse);
    setShow(false)
    loadTodos()
  };
  return (
    <div>
      <div className=" d-flex justify-content-center mt-5 gap-5">
        <input
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Enter your todos here"
          type="text"
        />
        <button onClick={createClick} className="btn btn-primary">
          Create
        </button>
      </div>
      {todoData.map((eachTodo) => (
        <div className="d-flex justify-content-center gap-5 mt-5 border border-4 container ">
          <h1>{eachTodo.todo}</h1>
          <button
            onClick={() => onEditClick(eachTodo)}
            className="btn btn-warning"
          >
            Edit
          </button>
          <button
            onClick={() => ondeleteClick(eachTodo.id)}
            className="btn btn-danger"
          >
            Delete
          </button>
        </div>
      ))}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input
            value={editData.todo}
            onChange={(e) => setEditData({ ...editData, todo: e.target.value })}
            className="form-control"
            type="text"
          />
          <button></button>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button  variant="primary" onClick={onEditsaveClick}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Todo;
