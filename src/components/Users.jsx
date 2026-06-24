import React, { use } from "react";

const Users = ({ usersPromise }) => {
  const users = use(usersPromise);
  console.log('users data:',users);
  return <div>
    <div>
        {
            users.map(user=> <p>{user.name}</p>)
        }
    </div>
  </div>;
};

export default Users;
