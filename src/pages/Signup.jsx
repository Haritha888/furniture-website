import "./Signup.css";

import { Link } from "react-router-dom";

const Signup = () => {

  return (

    <div className="signup-page">

      <form className="signup-form">

        <h1>Create Account</h1>

        <input
          type="text"
          placeholder="Full Name"
        />

        <input
          type="email"
          placeholder="Enter Email"
        />

        <input
          type="password"
          placeholder="Enter Password"
        />

        <button type="submit">
          Signup
        </button>

        {/* LOGIN LINK */}

        <p className="signup-text">

          Already have an account?

          <Link to="/login">
            Login
          </Link>

        </p>

      </form>

    </div>

  );
};

export default Signup;