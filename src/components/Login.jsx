import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    });

    const result = await response.json();
    if (response.ok) {
      // Set userId and username cookies
      document.cookie = `userId=${result.userId}; path=/; max-age=86400`; // 1 day
      document.cookie = `username=${result.username}; path=/; max-age=86400`; // 1 day
      // Redirect to home page
      navigate('/');
    } else {
      setMessage(result.error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h1 className="mb-4">Login</h1>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label">Username</label>
              <input {...register('username', { required: true })} type="text" className={`form-control ${errors.username ? 'is-invalid' : ''}`} id="username" />
              {errors.username && <div className="invalid-feedback">This field is required</div>}
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input {...register('password', { required: true })} type="password" className={`form-control ${errors.password ? 'is-invalid' : ''}`} id="password" />
              {errors.password && <div className="invalid-feedback">This field is required</div>}
            </div>
            <button type="submit" className="btn btn-primary w-100">Login</button>
          </form>
          {message && <div className="alert alert-danger mt-3">{message}</div>}
        </div>
      </div>
    </div>
  );
};

export default Login;
