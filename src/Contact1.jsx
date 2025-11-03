import React, { useState } from "react";

function Contact1() {
  const [data, setData] = useState({
    uname: "",
    mno: "",
    eid: "",
    pass: "",
  });

  const [result, setResult] = useState([]);
  const [editIndex, setEditIndex] = useState(-1); // track which row is being edited

  // Handle input changes
  function txtHandler(e) {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  }

  // Handle form submit (create or update)
  function submitHandler(e) {
    e.preventDefault();

    if (editIndex === -1) {
      // Add new record
      setResult([...result, data]);
    } else {
      // Update record
      const updatedList = result.map((item, index) =>
        index === editIndex ? data : item
      );
      setResult(updatedList);
      setEditIndex(-1); // reset after update
    }

    // Reset form after submit
    setData({ uname: "", mno: "", eid: "", pass: "" });
  }

  // Delete record
  function deleteHandler(index) {
    const filtered = result.filter((_, i) => i !== index);
    setResult(filtered);
  }

  // Edit record
  function editHandler(index) {
    setData(result[index]);
    setEditIndex(index);
  }

  return (
    <div>
      <h1>This is Contact Component</h1>

      <form onSubmit={submitHandler}>
        <label>Enter Name:</label>
        <input
          type="text"
          name="uname"
          value={data.uname}
          onChange={txtHandler}
          required
        />
        <br />
        <br />

        <label>Enter Mno:</label>
        <input
          type="text"
          name="mno"
          value={data.mno}
          onChange={txtHandler}
          required
        />
        <br />
        <br />

        <label>Enter Email:</label>
        <input
          type="email"
          name="eid"
          value={data.eid}
          onChange={txtHandler}
          required
        />
        <br />
        <br />

        <label>Enter Password:</label>
        <input
          type="password"
          name="pass"
          value={data.pass}
          onChange={txtHandler}
          required
        />
        <br />
        <br />

        <input
          type="submit"
          value={editIndex === -1 ? "Submit" : "Update"}
        />
      </form>

      <br />

      <table className="table table-bordered" border="1">
        <thead>
          <tr>
            <th>Username</th>
            <th>Mno</th>
            <th>Email</th>
            <th>Password</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {result.map((e, index) => (
            <tr key={index}>
              <td>{e.uname}</td>
              <td>{e.mno}</td>
              <td>{e.eid}</td>
              <td>{e.pass}</td>
              <td>
                <button onClick={() => editHandler(index)}>Edit</button>{" "}
                <button onClick={() => deleteHandler(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Contact1;
