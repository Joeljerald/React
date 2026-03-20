import React from "react";

function LoginStatus({ user }) {
  return (
    <div>
      {user.isLoggedIn ? `Welcome back,${user.name}!` : "Please login"}
      
    </div>
  );
}

export default LoginStatus;