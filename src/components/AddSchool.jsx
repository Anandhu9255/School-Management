import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';

const AddSchool = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [message, setMessage] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if userId cookie exists to determine authorization
    const userId = document.cookie.split('; ').find(row => row.startsWith('userId='));
    setIsAuthorized(!!userId);
  }, []);

  const onSubmit = async (data) => {
    if (!isAuthorized) {
      setMessage('You must be logged in to add a school.');
      return;
    }

    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('address', data.address);
    formData.append('city', data.city);
    formData.append('state', data.state);
    formData.append('contact', data.contact);
    formData.append('email_id', data.email_id);
    if (data.image && data.image[0]) {
      formData.append('image', data.image[0]);
    }

    try {
      const response = await fetch('/api/addSchool', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      setMessage(result.message || result.error);
      if (response.ok) {
        navigate('/showSchools');
      }
    } catch (error) {
      setMessage('Failed to connect to server. Please try again later.');
    }
  };

  if (!isAuthorized) {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning">
          You must be logged in to add a school. Please <Link to="/login">login</Link>.
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h1 className="mb-4">Add School</h1>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Name</label>
              <input {...register('name', { required: true })} type="text" className={`form-control ${errors.name ? 'is-invalid' : ''}`} id="name" />
              {errors.name && <div className="invalid-feedback">This field is required</div>}
            </div>
            <div className="mb-3">
              <label htmlFor="address" className="form-label">Address</label>
              <input {...register('address', { required: true })} type="text" className={`form-control ${errors.address ? 'is-invalid' : ''}`} id="address" />
              {errors.address && <div className="invalid-feedback">This field is required</div>}
            </div>
            <div className="mb-3">
              <label htmlFor="city" className="form-label">City</label>
              <input {...register('city', { required: true })} type="text" className={`form-control ${errors.city ? 'is-invalid' : ''}`} id="city" />
              {errors.city && <div className="invalid-feedback">This field is required</div>}
            </div>
            <div className="mb-3">
              <label htmlFor="state" className="form-label">State</label>
              <input {...register('state', { required: true })} type="text" className={`form-control ${errors.state ? 'is-invalid' : ''}`} id="state" />
              {errors.state && <div className="invalid-feedback">This field is required</div>}
            </div>
            <div className="mb-3">
              <label htmlFor="contact" className="form-label">Contact</label>
              <input {...register('contact', { required: true, pattern: /^[\d\s\+]+$/ })} type="text" className={`form-control ${errors.contact ? 'is-invalid' : ''}`} id="contact" />
              {errors.contact && <div className="invalid-feedback">Must be a valid contact number</div>}
            </div>
            <div className="mb-3">
              <label htmlFor="email_id" className="form-label">Email</label>
              <input {...register('email_id', { required: true, pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ })} type="email" className={`form-control ${errors.email_id ? 'is-invalid' : ''}`} id="email_id" />
              {errors.email_id && <div className="invalid-feedback">Invalid email</div>}
            </div>
            <div className="mb-3">
              <label htmlFor="image" className="form-label">Image</label>
              <input {...register('image', { required: true })} type="file" className={`form-control ${errors.image ? 'is-invalid' : ''}`} id="image" />
              {errors.image && <div className="invalid-feedback">This field is required</div>}
            </div>
            <button type="submit" className="btn btn-primary w-100">Submit</button>
          </form>
          {message && <div className="alert alert-info mt-3">{message}</div>}
        </div>
      </div>
    </div>
  );
};

export default AddSchool;
