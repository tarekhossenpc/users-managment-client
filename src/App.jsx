import { Suspense } from "react";
import Users from "./components/users";

function App() {
  const usersPromise = fetch("http://localhost:3000/users").then((res) =>
    res.json(),
  );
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
    <>
      <h3>Add User</h3>
      <form onSubmit={handleButtonSubmit}>
        <input type="text" name="name" id="" />
        <br />
        <input type="email" name="email" id="" />
        <br />
        <input type="submit" value="Add User" />
      </form>

      <h1>Users management client</h1>
      <Suspense fallback={<h1>Loading.....</h1>}>
        <Users usersPromise={usersPromise}></Users>
      </Suspense>
    </>
  );
}

export default App;
