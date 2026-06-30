import { Suspense, use } from "react";
import Users from "./components/users";

function App() {
  const usersPromise = fetch("http://localhost:3000/users").then((res) =>
    res.json(),
  );

  return (
    <>
      <h1>Users management client</h1>
      <Suspense fallback={<h1>Loading.....</h1>}>
        <Users usersPromise={usersPromise}></Users>
      </Suspense>
    </>
  );
}

export default App;
