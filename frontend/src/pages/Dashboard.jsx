import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

function Dashboard() {

    const navigate = useNavigate();

    const [devices, setDevices] = useState([]);

    const [form, setForm] = useState({
        deviceName: '',
        deviceType: '',
        modelNumber: '',
        serialNumber: '',
        status: 'offline'
    });

    const [error, setError] = useState('');

    const loadDevices = async () => {

        try {

            const response = await api.get('/devices');

            setDevices(response.data.devices);

        } catch (err) {

            setError('Unable to load devices');

        }
    };

    useEffect(() => {
        loadDevices();
    }, []);

    const addDevice = async (e) => {

        e.preventDefault();
        setError('');

        try {

            await api.post('/devices', form);

            setForm({
                deviceName: '',
                deviceType: '',
                modelNumber: '',
                serialNumber: '',
                status: 'offline'
            });

            loadDevices();

        } catch (err) {

            setError(
                err.response?.data?.message || 'Unable to add device'
            );

        }
    };

    const deleteDevice = async (id) => {

        try {

            await api.delete(`/devices/${id}`);

            loadDevices();

        } catch (err) {

            setError('Unable to delete device');

        }
    };

    const logout = () => {

        localStorage.removeItem('token');

        navigate('/login');

    };

    const online = devices.filter(
        device => device.status === 'online'
    ).length;

    const offline = devices.filter(
        device => device.status === 'offline'
    ).length;

    return (

        <div className="dashboard">

            <header className="header">

                <h2>Smart Device Management</h2>

                <button onClick={logout}>
                    Logout
                </button>

            </header>

            <h1>Dashboard</h1>

            {error && <p className="error">{error}</p>}

            <div className="stats">

                <div className="stat-card">
                    <h3>Total Devices</h3>
                    <h1>{devices.length}</h1>
                </div>

                <div className="stat-card">
                    <h3>Online Devices</h3>
                    <h1>{online}</h1>
                </div>

                <div className="stat-card">
                    <h3>Offline Devices</h3>
                    <h1>{offline}</h1>
                </div>

            </div>

            <div className="device-form">

                <h2>Add New Device</h2>

                <form onSubmit={addDevice}>

                    <input
                        placeholder="Device Name"
                        value={form.deviceName}
                        onChange={(e) => setForm({
                            ...form,
                            deviceName: e.target.value
                        })}
                        required
                    />

                    <input
                        placeholder="Device Type"
                        value={form.deviceType}
                        onChange={(e) => setForm({
                            ...form,
                            deviceType: e.target.value
                        })}
                        required
                    />

                    <input
                        placeholder="Model Number"
                        value={form.modelNumber}
                        onChange={(e) => setForm({
                            ...form,
                            modelNumber: e.target.value
                        })}
                        required
                    />

                    <input
                        placeholder="Serial Number"
                        value={form.serialNumber}
                        onChange={(e) => setForm({
                            ...form,
                            serialNumber: e.target.value
                        })}
                        required
                    />

                    <select
                        value={form.status}
                        onChange={(e) => setForm({
                            ...form,
                            status: e.target.value
                        })}
                    >
                        <option value="online">Online</option>
                        <option value="offline">Offline</option>
                        <option value="maintenance">Maintenance</option>
                    </select>

                    <button type="submit">
                        Add Device
                    </button>

                </form>

            </div>

            <div className="device-list">

                <h2>Registered Devices</h2>

                <table>

                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Type</th>
                            <th>Model</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {devices.map(device => (

                            <tr key={device._id}>

                                <td>{device.deviceName}</td>

                                <td>{device.deviceType}</td>

                                <td>{device.modelNumber}</td>

                                <td>{device.status}</td>

                                <td>
                                    <button
                                        onClick={() =>
                                            deleteDevice(device._id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Dashboard;
