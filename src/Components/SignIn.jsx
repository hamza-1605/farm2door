import {useState} from 'react'
import AuthImg from '../assets/AuthIMG.jpg'
import { Link , useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function SignIn( {setUser} ) {

  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent default form reload

    try {
      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials)
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }

      // ✅ Store token and user data
      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem("user", JSON.stringify(data));

      // ✅ Update user state in parent
      setUser(data);

      // ✅ Redirect to profile or homepage
      navigate("/");
      toast.success('Logged In successfully!')

    } 
    catch (err) {
      console.error("Login error", err);
      setError("An error occurred during login.");
    }
  };

  
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
     <div className='container my-4' id="background">
        <h2 className='my-5 text-center' >Please Login to continue with Farm2Door</h2>
        <div className="signup-container">
            <form className='mt-5' onSubmit={ handleSubmit }>
                <div className="mb-3 mt-4">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input type="email" className="form-control shadow" name="email" id="email" value={credentials.email} onChange={onChange} placeholder='Enter your email address' aria-describedby="emailHelp" autoComplete='email' required/>
                    <div id="emailHelp" className="form-text"></div>
                </div>
                <div className="mb-3 position-relative">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input type={showPassword ? "text" : "password"} className="form-control shadow" placeholder='Enter your password' name="password" id="password" value={credentials.password} autoComplete='current-password' onChange={onChange} required/>
                    <span
                      onClick={() => setShowPassword(prev => !prev)}
                      style={{
                        cursor: "pointer",
                        position: "absolute",
                        top: "55%",
                        right: "10px"
                      }}
                    >
                      <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                    </span>
                </div>
                <button type="submit" className="btn btn-success my-1">Login</button>
                <p className='mt-4'>New to Farm2Door? <Link to="/signup">Create an account</Link></p>
            </form>
            <img src={AuthImg} alt="signup" className='shadow' />
        </div>              
      </div> 
    </>
  )
}

export default SignIn
