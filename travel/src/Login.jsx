// import App from "./App"
import { Link } from "react-router-dom";
import "./login.css";

function Login() {
  return (
    <div className="login">
      <div>
        <Link to="/"  style={{ textDecoration: "none" }}>
          <h1>Back to Hom Page</h1>
        </Link>
      </div>
      {/* <img width={"200px"} src={image} alt="" /> */}
      <div className="login-box">
        <h2>Log In With Us</h2>
        <form>
          <div className="user-box">
            <input id="email" type="email" name="email" required />
            <label htmlFor="email">Email</label>
          </div>
          <div className="user-box">
            <input id="password" type="password" name="password" required />
            <label htmlFor="password">Password</label>
          </div>
          <button className="btn">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
