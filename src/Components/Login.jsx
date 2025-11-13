import {useState} from 'react'
import { Link , useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';

function Login( {setUser} ) {
  const navigate = useNavigate()
  const [credentials, setCredentials] = useState({ email: "", password: "" });

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleRedirect = (e) => {
    e.preventDefault();
    // Hide the modal
    const modal = window.bootstrap.Modal.getInstance(document.getElementById('signupModal'));
    modal.hide();
    navigate('/signup') ;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/api/users/login' , {
        method: "POST" ,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials)
      })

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

      // ✅ Redirect to homepage
      navigate("/");
      document.getElementById('signUp').click();
      toast.success('Logged In successfully!')
    } 
    catch (error) {
      console.error( "Login error: " , error )  
    }
  }

  const [showPassword, setShowPassword] = useState(false);

// s
  return (
    <>
      <button hidden type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#signupModal" id='signUp'>
        Login In
      </button>

      <div className="modal fade" id="signupModal" tabIndex="-1" aria-labelledby="signupModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content rounded-3">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold" id="signupModalLabel">Login</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" ></button>
            </div>

            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email address</label>
                  <input type="email" className="form-control" id="email" name="email" onChange={onChange} placeholder="Enter your Email address"/>
                </div>

              
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input type={ showPassword ? "text" : "password" } className="form-control" id="password" name="password" onChange={onChange} placeholder="Enter your Password"/>
                  <span
                    onClick={() => setShowPassword(prev => !prev)}
                    style={{
                      cursor: "pointer",
                      position: "absolute",
                      top: "50%",
                      right: "25px",
                      transform: "translateY(-40%)"
                    }}
                  >
                    <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                  </span>
                </div>

              
                {/* <p className="small mb-3">
                  By Signup, you agree to our <a href="#">Terms of Service</a> & <a href="#">Privacy Policy</a>
                </p> */}

          
                <button type="submit" className="btn btn-success w-100 my-2">Login Now</button>

              
                <div className="text-center mt-3">
                  <small>Don't have an account? <a href="#" onClick={handleRedirect}>Sign up here</a></small>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
      
    </>
  )
}

export default Login
