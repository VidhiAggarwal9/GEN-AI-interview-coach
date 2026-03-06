import { useNavigate } from "react-router-dom";
import "./login.scss";
function Login(){

  const navigate = useNavigate();

  const handleLogin = (e)=>{
    e.preventDefault();

    // After login go to AI page
    navigate("/ai");
  }

  return(

    <div className="container">

      <h2>AI Mock Interview Coach</h2>

      <form onSubmit={handleLogin}>

        <input type="text" placeholder="Username" required/>
        <input type="password" placeholder="Password" required/>

        <button type="submit">Login</button>

      </form>

      <div className="link">
        Don't have account?
        <span onClick={()=>navigate("/register")}>
          Create Account
        </span>
      </div>

    </div>

  )
}

export default Login