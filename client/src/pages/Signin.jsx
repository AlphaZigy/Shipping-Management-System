import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { setCredentials } from '../redux/authSlice';
import logo from '../assets/ps-logo.png';
import LockIcon from '@mui/icons-material/Lock';

const SigninSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email address').required('Required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Required'),
});

const Signin = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (values, { setSubmitting, resetForm, setErrors }) => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/token/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: values.email,
          password: values.password,
        }),
      });

      const data = await response.json();

      if (response.ok && data.access) {
        toast.success('Signed in successfully!');
        // Store in Redux
        dispatch(setCredentials({
          accessToken: data.access,
          user: data.user,
        }));
        // Optionally persist to localStorage for reloads
        localStorage.setItem('accessToken', data.access);
        localStorage.setItem('user', JSON.stringify(data.user));
        resetForm();
        navigate('/'); 
      } else {
        setErrors({ email: ' ', password: ' ' });
        toast.error(
          data.detail ||
            'Invalid email or password. Please try again.'
        );
      }
    } catch (error) {
      toast.error('Network error. Please try again.');
    }
    setSubmitting(false);
  };

  return (
    <div className="container">
      <div className="auth">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-lg-4">
            <div className="auth-form p-4">
              <div className="logo-w text-center">
                <Link to="/"><img src={logo} height={60} alt="OmniContact Logo" /></Link>
              </div>
              <p className="mt-3 mb-4 text-center">Please enter your login credentials.</p>
              <Formik
                initialValues={{ email: '', password: '' }}
                validationSchema={SigninSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting }) => (
                  <Form>
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">
                        Email address:
                      </label>
                      <Field
                        type="email"
                        name="email"
                        id="email"
                        className="form-control"
                        placeholder="Enter email"
                      />
                      <ErrorMessage name="email" component="div" className="text-danger" />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="password" className="form-label">
                        Password:
                      </label>
                      <Field
                        type="password"
                        name="password"
                        id="password"
                        className="form-control"
                        placeholder="Enter password"
                      />
                      <ErrorMessage name="password" component="div" className="text-danger" />
                    </div>
                    <button type="submit" className="btn-omni-st" disabled={isSubmitting}>
                      {isSubmitting ? (
                        'Signing In...'
                      ) : (
                        <>
                          <LockIcon style={{ marginRight: '8px' }} />
                          Sign In
                        </>
                      )}
                    </button>
                  </Form>
                )}
              </Formik>
              <div className="mt-3 text-center">
                <Link to="/sign-up" className="app-links">
                  Don't have an account? Sign Up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signin;
