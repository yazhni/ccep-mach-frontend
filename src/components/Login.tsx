import { useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import BASE_URL from "../config/api.tsx"
const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().required('Password is required'),
});

export default function Login() {
  const navigate = useNavigate();
useEffect(() => {
  const token = localStorage.getItem('token');
  if (token) {
    navigate('/goals');
  }
}, []);
  return (
    <div className="card p-4 mx-auto" style={{ maxWidth: 400 }}>
      <h3 className="mb-3">Login</h3>
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={LoginSchema}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            const res = await axios.post(`${BASE_URL}/api/users/login`, values);
            localStorage.setItem('token', res.data.token);
            toast.success('Logged in successfully!');
            navigate('/goals');
          } catch (err: any) {
            if (err.response?.status === 404) {
              toast.error('User not found! Please register.');
              navigate('/register');
            } else {
              toast.error(err.response?.data?.message || 'Login failed');
            }
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="d-flex flex-column gap-2">
            <Field name="email" type="email" className="form-control" placeholder="Email" />
            <ErrorMessage name="email" component="div" className="text-danger" />

            <Field name="password" type="password" className="form-control" placeholder="Password" />
            <ErrorMessage name="password" component="div" className="text-danger" />

            <button type="submit" className="btn btn-primary mt-2" disabled={isSubmitting}>Login</button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
