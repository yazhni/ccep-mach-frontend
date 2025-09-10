import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import BASE_URL from "../config/api.tsx"

const RegisterSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="card p-4 mx-auto" style={{ maxWidth: 400 }}>
      <h3 className="mb-3">Register</h3>
      <Formik
        initialValues={{ name: '', email: '', password: '' }}
        validationSchema={RegisterSchema}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            await axios.post(`${BASE_URL}/api/users/register`, values);
            toast.success('Registered successfully!');
            navigate('/login');
          } catch (err: any) {
            toast.error(err.response?.data?.message || 'Registration failed');
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="d-flex flex-column gap-2">
            <Field name="name" className="form-control" placeholder="Name" />
            <ErrorMessage name="name" component="div" className="text-danger" />

            <Field name="email" type="email" className="form-control" placeholder="Email" />
            <ErrorMessage name="email" component="div" className="text-danger" />

            <Field name="password" type="password" className="form-control" placeholder="Password" />
            <ErrorMessage name="password" component="div" className="text-danger" />

            <button type="submit" className="btn btn-primary mt-2" disabled={isSubmitting}>Register</button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
