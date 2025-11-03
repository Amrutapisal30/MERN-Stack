import React from "react";
import { useParams } from "react-router-dom";

function UserList() {
  const { id } = useParams();

  const userInfo = [
    { userId: "123", userName: "John", role: "Admin", city: "Pune" },
    { userId: "456", userName: "Blake", role: "Account", city: "Mumbai" },
    { userId: "987", userName: "Martin", role: "Developer", city: "Delhi" },
    { userId: "124", userName: "Amruta", role: "Hr", city: "Pune" },
  ];

  const user = userInfo.find((e) => e.userId === id);
  return (
    <div style={{ textAlign: "center" }}>
      <h2>User Details</h2>
      {user ? (
        <div>
          <p><b>UserId:</b> {user.userId}</p>
          <p><b>UserName:</b> {user.userName}</p>
          <p><b>Role:</b> {user.role}</p>
          <p><b>City:</b> {user.city}</p>
        </div>
      ) : (
        <p style={{ color: "red" }}>User not found</p>
      )}
    </div>
  );
}
export default UserList;
