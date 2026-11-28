import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');

    const handleSubmit = async (e) => {

        e.preventDefault();
        setError('');

        try {

            const response = await api.post('/auth/login', form);

            localStorage.setItem('token', response.data.token);

            navigate('/dashboard');

        } catch (err) {

            setError(
                err.response?.data?.message || 'Login failed'
            );

        }
    };

    return (

        <div className="auth-container">

            <div className="auth-card">

                <h1>Smart Device Management</h1>

                <h2>Login</h2>

                {error && <p className="error">{error}</p>}

                <form onSubmit={handleSubmit}>

                    <input
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                email: e.target.value
                            })
                        }
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                password: e.target.value
                            })
                        }
                        required
                    />

                    <button type="submit">
                        Login
                    </button>

                </form>

                <p>
                    New user?
                    <Link to="/register"> Register</Link>
                </p>

            </div>

        </div>
    );
}

export default Login;
