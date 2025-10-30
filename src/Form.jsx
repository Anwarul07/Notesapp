import { useState } from "react";
import api from "./apis";
import { Navigate, useNavigate } from "react-router-dom";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "./constants";
import LoadingIndicator from "./LoadingIndicator";
import { Link } from "react-router-dom";
import { useActionState } from "react";

function Form({ route, method }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const name = method === "login" ? "Login" : "Register";
  const swipe = method === "login" ? true : false;

  const handleValidate = () => {
    let usernamevalid = username;
    let passwordvalid = password;

    let regex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*()_+]).{8,20}$/;

    if (
      usernamevalid.length <= 5 ||
      usernamevalid.length >= 15 ||
      usernamevalid === ""
    ) {
      return {
        error:
          "Username must be greator than 5 and less than 15  and can't be  empty  ",
        usernamevalid,
        passwordvalid,
      };
    } else if (!regex.test(passwordvalid) || passwordvalid === "") {
      return {
        error:
          "Password must be at least  characters long and can't be empty  ",
        usernamevalid,
        passwordvalid,
      };
    } else {
      return { message: "Strong creadential ✅ " };
    }
  };
  handleValidate();
  const validationResult = handleValidate();

  const handleSubmit = async () => {
    handleValidate();

    try {
      const res = await api.post(route, { username, password });
      if (method === "login") {
        localStorage.setItem(ACCESS_TOKEN, res.data.access);
        localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
        navigate("/");
        console.log(data);
      } else {
        navigate("/login");
      }
    } catch (error) {
      if (method === "login") {
        alert("invalid creadential ❌ ");
        console.log("invalid creadential ❌" + error);
      } else {
        alert("pls use required creadential ❌");
        console.log("pls use required creadential ❌" + error);
      }
    }
  };

  const [data, action, pending] = useActionState(handleSubmit, undefined);

  return (
    <>
      <form action={action} className="form-container">
        <h1>{name}</h1>
        <input
          className="form-input"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          name="username"
        />
        <input
          className="form-input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          name="password"
        />
        <span className={"text-green-600 "}>
          {validationResult?.message && (
            <span>{validationResult.message} </span>
          )}
        </span>
        <span className={"text-red-600 pl-6"}>
          {validationResult?.error && <span>{validationResult.error} </span>}
        </span>

        {pending && <LoadingIndicator />}
        <button className="form-button" type="submit" disabled={pending}>
          {name}
        </button>
        <div>
          {swipe == true ? (
            <p>
              Don't have an accout ? <Link to={"/register"}>Register here</Link>
            </p>
          ) : (
            <p>
              Already have an account ? <Link to={"/login"}>Login here</Link>
            </p>
          )}
        </div>
      </form>
    </>
  );
}

export default Form;
