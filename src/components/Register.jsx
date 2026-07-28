import { useState } from "react"

export default function Register()
{

    const [formData,setFormData]=useState({
        uname:'',uemail:'', upass:'',ucpass:''
    })
    const [errors,setErrors]=useState({});
    const [successMsg,setSuccessMsg]=useState('');

    const handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value})
    }

    const validate=()=>{
        let newErrors={};
        if(!formData.uname) newErrors.uname='Name is required';
        if(!formData.uemail) newErrors.uemail='Email is required';
        if(!formData.upass) newErrors.upass='Password is required';
        if(!formData.ucpass) newErrors.ucpass='Confirm password is required';
        if(formData.upass !== formData.ucpass) newErrors.ucpass='Password and confirm password does not match';
        return newErrors;

    }

    const handleSubmit=(e)=>{
        
        e.preventDefault();// refresh page 
        const validateErrors=validate();
        setErrors(validateErrors);
        if(Object.keys(validateErrors).length===0)
        {
            setSuccessMsg("Registration done successfully!!");
        }
        else
        {
            setSuccessMsg("Registration failed!! Try again..");
        }
    }
    return(
        <div className="register-page">
            <div className="register-card">
                <div className="register-header">
                    <h1>Register Here</h1>
                   
                </div>

                {successMsg && <div className="success-text">{successMsg}</div>}

                <form className="register-form" onSubmit={handleSubmit}>
                    <div className="form-field">
                        <label htmlFor="uname">Name</label>
                        <input
                            id="uname"
                            type="text"
                            placeholder="Enter name"
                            name="uname"
                            onChange={handleChange}
                        />
                        {errors.uname && <p className="error-text">{errors.uname}</p>}
                    </div>

                    <div className="form-field">
                        <label htmlFor="uemail">Email</label>
                        <input
                            id="uemail"
                            type="email"
                            placeholder="Enter email"
                            name="uemail"
                            onChange={handleChange}
                        />
                        {errors.uemail && <p className="error-text">{errors.uemail}</p>}
                    </div>

                    <div className="form-field">
                        <label htmlFor="upass">Password</label>
                        <input
                            id="upass"
                            type="password"
                            placeholder="Enter password"
                            name="upass"
                            onChange={handleChange}
                        />
                        {errors.upass && <p className="error-text">{errors.upass}</p>}
                    </div>

                    <div className="form-field">
                        <label htmlFor="ucpass">Confirm Password</label>
                        <input
                            id="ucpass"
                            type="password"
                            placeholder="Confirm password"
                            name="ucpass"
                            onChange={handleChange}
                        />
                        {errors.ucpass && <p className="error-text">{errors.ucpass}</p>}
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="primary-button">Register</button>
                        <button type="button" className="secondary-button">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    )

}