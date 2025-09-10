import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import BASE_URL from "../config/api.tsx"

type Goal = { _id: string; title: string; targetDate: string; description: string };

const GoalSchema = Yup.object().shape({
  title: Yup.string().required('Title is required'),
  targetDate: Yup.date()
    .min(new Date(), 'Target date cannot be in the past')
    .required('Target date is required'),
  description: Yup.string().required('Description is required'),
});

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) return;
    const fetchGoals = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${BASE_URL}/api/health-goals`, { headers: { Authorization: `Bearer ${token}` } });
        setGoals(res.data);
      } catch {
        toast.error('Failed to load goals');
      } finally {
        setLoading(false);
      }
    };
    fetchGoals();
  }, [token]);

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${BASE_URL}/api/health-goals/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setGoals(goals.filter(g => g._id !== id));
      toast.success('Goal deleted!');
    } catch {
      toast.error('Failed to delete goal');
    }
  };

  const handleEdit = (goal: Goal) => {
    setEditingGoal(goal);
  };

  const handleUpdate = async (values: { title: string; targetDate: string; description: string }, { setSubmitting, resetForm }: any) => {
    if (!editingGoal) return;
    try {
      const res = await axios.put(`${BASE_URL}/api/health-goals/${editingGoal._id}`, values, { headers: { Authorization: `Bearer ${token}` } });
      setGoals(goals.map(g => g._id === editingGoal._id ? res.data : g));
      toast.success('Goal updated!');
      setEditingGoal(null);
      resetForm();
    } catch {
      toast.error('Failed to update goal');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h3 className="mb-3">Your Health Goals</h3>

      <Formik
        enableReinitialize
        initialValues={{
          title: editingGoal ? editingGoal.title : '',
          targetDate: editingGoal ? editingGoal.targetDate.slice(0, 10) : '',
          description: editingGoal ? editingGoal.description : '',
        }}
        validationSchema={GoalSchema}
        onSubmit={editingGoal ? handleUpdate : async (values, { setSubmitting, resetForm }) => {
          try {
            const res = await axios.post(`${BASE_URL}/api/health-goals`, values, { headers: { Authorization: `Bearer ${token}` } });
            setGoals([...goals, res.data]);
            toast.success('Goal added successfully!');
            resetForm();
          } catch {
            toast.error('Failed to create goal');
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting, resetForm }) => (
          <Form className="mb-4 row g-2">
            <div className="col-md-3">
              <Field name="title" className="form-control" placeholder="Goal Title" />
              <ErrorMessage name="title" component="div" className="text-danger" />
            </div>
            <div className="col-md-3">
              <Field name="targetDate" type="date" className="form-control" />
              <ErrorMessage name="targetDate" component="div" className="text-danger" />
            </div>
            <div className="col-md-4">
              <Field name="description" className="form-control" placeholder="Description" />
              <ErrorMessage name="description" component="div" className="text-danger" />
            </div>
            <div className="col-md-2 d-flex align-items-start">
              <button type="submit" className="btn btn-primary me-2" disabled={isSubmitting}>
                {editingGoal ? 'Update Goal' : 'Add Goal'}
              </button>
              {editingGoal && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => { setEditingGoal(null); resetForm(); }}
                >
                  Cancel
                </button>
              )}
            </div>
          </Form>
        )}
      </Formik>

      {loading ? <p>Loading...</p> : goals.length === 0 ? <p>No goals yet.</p> :
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead className="table-light">
              <tr>
                <th>Title</th>
                <th>Target Date</th>
                <th>Description</th>
                <th style={{ width: 140 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {goals.map(g => (
                <tr key={g._id}>
                  <td>{g.title}</td>
                  <td>{new Date(g.targetDate).toLocaleDateString()}</td>
                  <td>{g.description}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => handleEdit(g)}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(g._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      }
    </div>
  );
}
