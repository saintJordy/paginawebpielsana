'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { API_URL } from '@/lib/api';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();

    const handleSubmit = async (e?: React.FormEvent | React.KeyboardEvent | React.MouseEvent) => {
        if (e) e.preventDefault();
        console.log('Login form submitted');
        setError('');

        try {
            const payload = { email, password };
            console.log('Sending payload:', JSON.stringify(payload));
            console.log('Fetching login...', `${API_URL}/users/login/`);
            const res = await fetch(`${API_URL}/users/login/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });
            console.log('Login response status:', res.status);

            if (res.ok) {
                const data = await res.json();
                console.log('Login success', data);
                login(data.access, data.refresh);
            } else {
                console.log('Login failed');
                setError('Credenciales inválidas');
            }
        } catch (err) {
            console.error('Login error:', err);
            setError('Error al iniciar sesión');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10">
            <h1 className="text-3xl font-bold mb-6 text-center">Iniciar Sesión</h1>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <div className="bg-white p-8 rounded shadow-md">
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 mb-2">Contraseña</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border p-2 rounded"
                        required
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                handleSubmit(e);
                            }
                        }}
                    />
                </div>
                <button
                    type="button"
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                    onClick={handleSubmit}
                >
                    Ingresar
                </button>
            </div>
        </div>
    );
}
