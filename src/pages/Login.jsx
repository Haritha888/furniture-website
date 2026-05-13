import "./Login.css";

import { Link } from "react-router-dom";

const Login = () => {

  return (

    <div className="login-page">

      <form className="login-form">

        <h1>Login</h1>

        <input
          type="email"
          placeholder="Enter Email"
        />

        <input
          type="password"
          placeholder="Enter Password"
        />

        <button type="submit">
          Login
        </button>

        {/* SIGNUP LINK */}

        <p className="login-text">

          Don't have an account?

          <Link to="/signup">
            Signup
          </Link>

        </p>

      </form>

    </div>

  );
};

export default Login;