import React from 'react'

function Emptable() {
  const emp = [
    { id: 101, name: 'john', salary: 45000, dept: 'it', city: 'pune' },
    { id: 102, name: 'martin', salary: 47000, dept: 'comp', city: 'pune' },
    { id: 103, name: 'blake', salary: 87000, dept: 'entc', city: 'mumbai' },
    { id: 104, name: 'tiger', salary: 25000, dept: 'it', city: 'nagar' },
    { id: 105, name: 'scoot', salary: 47000, dept: 'comp', city: 'nashik' },
  ];

  return (
    <>
      <table border="3" cellPadding="10px">
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
            <th>salary</th>
            <th>dept</th>
            <th>city</th>
          </tr>
        </thead>
        <tbody>
          {emp.map((e) => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.name}</td>
              <td>{e.salary}</td>
              <td>{e.dept}</td>
              <td>{e.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
export default Emptable;
