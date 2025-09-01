import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    setMessage(result.message || result.error);
    if (response.ok) {
      // Redirect to login page after successful registration
      navigate('/login');
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h1 className="mb-4">Register</h1>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label">Username</label>
              <input {...register('username', { required: true })} type="text" className={`form-control ${errors.username ? 'is-invalid' : ''}`} id="username" />
              {errors.username && <div className="invalid-feedback">This field is required</div>}
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input {...register('email', { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })} type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`} id="email" />
              {errors.email && <div className="invalid-feedback">Invalid email</div>}
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input {...register('password', { required: true, minLength: 6 })} type="password" className={`form-control ${errors.password ? 'is-invalid' : ''}`} id="password" />
              {errors.password && <div className="invalid-feedback">Password must be at least 6 characters</div>}
            </div>
            <button type="submit" className="btn btn-primary w-100">Register</button>
          </form>
          {message && <div className="alert alert-info mt-3">{message}</div>}
        </div>
      </div>
    </div>
  );
};

export default Register;
