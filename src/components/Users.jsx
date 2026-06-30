import React, { use } from "react";

const Users = ({ usersPromise }) => {
  const users = use(usersPromise);
  console.log("users data:", users);
  const handleButtonSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log("Users name :", name, email);
    const newUser = {
      name,
      email,
    };
    //send data to the server
    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
      });
  };
  return (
    <div>
     <div>
       <h3>Add User</h3>
      <form onSubmit={handleButtonSubmit}>
        <input type="text" name="name" id="" />
        <br />
        <input type="email" name="email" id="" />
        <br />
        <input type="submit" value="Add User" />
      </form>
     </div>
      <div>
        {users.map((user) => (
          <p>{user.name}</p>
        ))}
      </div>
    </div>
  );
};

export default Users;
