import { useNavigate } from "react-router-dom";

function Register(){

  const navigate = useNavigate();

  const handleRegister = (e)=>{
    e.preventDefault();

    // After register go to login
    navigate("/");
  }

  return(

    <div className="container">

      <h2>Create Account</h2>

      <form onSubmit={handleRegister}>

        <input type="text" placeholder="Username" required/>
        <input type="email" placeholder="Email" required/>
        <input type="password" placeholder="Password" required/>

        <button type="submit">Register</button>

      </form>

      <div className="link">
        Already have account?
        <span onClick={()=>navigate("/")}>
          Login
        </span>
      </div>

    </div>

  )
}

export default Register