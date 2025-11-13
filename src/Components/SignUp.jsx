import { useState } from "react"
import authImg2 from '../assets/AuthIMG2.jpg'
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

function SignUp() {
    const navigate = useNavigate(); 

    const [credentials, setCredentials] = useState({ uname:"" , email: "" , password: ""  , cpassword: ""})

    const onChange = (e) => {
        setCredentials({...credentials , [e.target.name]: e.target.value })
    }

    const submitForm = async (e) => {
        e.preventDefault() ;

        if( credentials.cpassword !== credentials.password ){
            toast.warning('Your passwords do not match. Try again');
            return;
        }

        try{
            const loadingToast = toast.loading('Account Creating...');
            
            const response = await fetch('http://localhost:5000/api/users/register' , {
                method: "POST" ,
                headers: {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify({ name: credentials.uname , email: credentials.email, password: credentials.password }) 
            })

            const json = await response.json() ;

            if(response.ok){
                toast.update( loadingToast , { render: 'Account Creation Successful.', type: 'Success', isLoading: false, autoClose: 4000 });
                
                navigate('/signin') ;
            }
            else{
                toast.update( loadingToast , { render: 'Email already taken.', type: 'warning', isLoading: false, autoClose: 4000 });

                console.log(json.message) ;
                // triggerAlert( 'Sign up Failed' , json.message)
            }
        }
        catch(err) {
            toast.update( loadingToast , { isLoading: false });
            console.error("Sign up Error : " , err)
        }
    }
    
    const [showPassword, setShowPassword] = useState(false);
    const [showCPassword, setShowCPassword] = useState(false);

  return (
    <>
    <div className='container my-5' id="background">
        <h2 className="my-5" style={{textAlign: "center"}}>Sign up to start shopping from Farm2Door</h2>
        <div className="signup-container">
            <img src={authImg2} />

            <form onSubmit={submitForm} >
                <div className="mt-3">
                    <label htmlFor="uname" className="form-label">Name*</label>
                    <input type="text" className="form-control shadow" name="uname" id="uname" value={credentials.uname} aria-describedby="emailHelp" onChange={onChange} minLength={3} required/>
                </div>
                <div className="my-2">
                    <label htmlFor="email" className="form-label">Email address*</label>
                    <input type="email" className="form-control shadow" name="email" id="email" value={credentials.email} aria-describedby="emailHelp" autoComplete='username' onChange={onChange} required/>
                </div>
                <div className="my-2 position-relative">
                    <label htmlFor="password" className="form-label">Password*</label>
                     <input
                        type={showPassword ? "text" : "password"}
                        className="form-control shadow"
                        name="password"
                        id="password"
                        value={credentials.password}
                        autoComplete='new-password'
                        onChange={onChange}
                        minLength={8}
                        required
                    />
                    <span
                        onClick={() => setShowPassword(prev => !prev)}
                        style={{
                        cursor: "pointer",
                        position: "absolute",
                        top: "50%",
                        right: "10px"
                        }}
                    >
                        <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                    </span>
                </div>
                <div className="my-2 position-relative">
                    <label htmlFor="cpassword" className="form-label">Confirm Password*</label>
                    <input
                        type={showCPassword ? "text" : "password"}
                        className="form-control shadow"
                        name="cpassword"
                        id="cpassword"
                        value={credentials.cpassword}
                        autoComplete='new-password'
                        onChange={onChange}
                        minLength={5}
                        required
                    />
                    <span
                        onClick={() => setShowCPassword(prev => !prev)}
                        style={{
                        cursor: "pointer",
                        position: "absolute",
                        top: "50%",
                        right: "10px"
                        }}
                    >
                        <i className={`bi ${showCPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                    </span>
                </div>
                <button type="submit" className="btn btn-success my-3">Create an Account</button>
                <p className="my-2" style={{color: "green" , fontSize: "13px"}}>*By continuing, you agree to our Terms of Service & Privacy Policy</p>
                <p className='mt-4'>Already have an account? <Link to="/signin">Login Here</Link></p>
            </form>
        </div>
    </div> 
    </>
  )
}

export default SignUp
