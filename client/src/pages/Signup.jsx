import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom'; // <-- import useNavigate
import logo from '../assets/ps-logo.png';
import LockIcon from '@mui/icons-material/Lock';
import ReCAPTCHA from 'react-google-recaptcha';

const SignupSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  mobile: Yup.string().required('Mobile number is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm your password'),
  recaptcha: Yup.string().required('Please complete the reCAPTCHA'),
});

const Signup = () => {
  const recaptchaRef = React.useRef(null);
  const navigate = useNavigate();

  const handleSubmit = async (values, { setSubmitting, resetForm, setErrors }) => {
    try {
      const payload = {
        name: values.name,
        email: values.email,
        mobile: values.mobile,
        password: values.password,
      };

      const response = await fetch('http://127.0.0.1:8000/api/users/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      let data = null;
      try {
        data = await response.json();
      } catch (jsonErr) {
        console.error('Could not parse JSON:', jsonErr);
      }

      console.log('Signup response:', response);
      console.log('Signup response data:', data);

      if (response.ok) {
        toast.success('Signed up successfully!');
        resetForm();
        if (recaptchaRef.current) recaptchaRef.current.reset();
        navigate('/sign-in'); 
      } else {
        if (data && typeof data === 'object') {
          setErrors(data);
          Object.entries(data).forEach(([field, msg]) => {
            if (Array.isArray(msg)) {
              msg.forEach(m => toast.error(`${field}: ${m}`));
            } else {
              toast.error(`${field}: ${msg}`);
            }
          });
        } else {
          toast.error('Signup failed. Please try again.');
        }
      }
    } catch (error) {
      console.error('Network or fetch error:', error);
      toast.error('Network error. Please try again.');
    }
    setSubmitting(false);
  };

  return (
    <div className="container">
      <div className="auth">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-lg-5">
            <div className="auth-form p-4">
              <div className="logo-w text-center">
                <Link to="/"><img src={logo} height={60} alt="OmniContact Logo" /></Link>
              </div>
              <p className="mt-3 mb-4 text-center">
                Create your account by filling out the form below.
              </p>
              <Formik
                initialValues={{
                  name: '',
                  email: '',
                  mobile: '',
                  password: '',
                  confirmPassword: '',
                  recaptcha: '',
                }}
                validationSchema={SignupSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting, setFieldValue }) => (
                  <Form>
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label">
                        Full Name:
                      </label>
                      <Field
                        type="text"
                        name="name"
                        id="name"
                        className="form-control"
                        placeholder="Enter your full name"
                      />
                      <ErrorMessage name="name" component="div" className="text-danger" />
                    </div>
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
                      <label htmlFor="mobile" className="form-label">
                        Mobile Number:
                      </label>
                      <Field
                        type="text"
                        name="mobile"
                        id="mobile"
                        className="form-control"
                        placeholder="Enter your mobile number"
                      />
                      <ErrorMessage name="mobile" component="div" className="text-danger" />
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
                    <div className="mb-3">
                      <label htmlFor="confirmPassword" className="form-label">
                        Confirm Password:
                      </label>
                      <Field
                        type="password"
                        name="confirmPassword"
                        id="confirmPassword"
                        className="form-control"
                        placeholder="Confirm password"
                      />
                      <ErrorMessage name="confirmPassword" component="div" className="text-danger" />
                    </div>
                    <div className="mb-3">
                      <ReCAPTCHA
                        ref={recaptchaRef}
                        sitekey={import.meta.env.VITE_SITE_CLIENT} // Replace with your actual reCAPTCHA site key if needed
                        onChange={(value) => setFieldValue('recaptcha', value)}
                      />
                      <ErrorMessage name="recaptcha" component="div" className="text-danger" />
                    </div>
                    <button type="submit" className="btn-omni-st" disabled={isSubmitting}>
                      {isSubmitting ? (
                        'Signing Up...'
                      ) : (
                        <>
                          <LockIcon style={{ marginRight: '8px' }} />
                          Sign Up
                        </>
                      )}
                    </button>
                  </Form>
                )}
              </Formik>
              <div className="mt-3 text-center">
                <Link to="/sign-in" className="app-links">
                  Already have an account? Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
