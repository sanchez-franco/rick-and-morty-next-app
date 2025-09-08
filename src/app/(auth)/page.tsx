'use client';

import { observer } from 'mobx-react-lite';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { appStore } from '../stores/AppStore';

const LoginPage: React.FC = observer(() => {
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const router = useRouter();

    useEffect(() => {
        if (appStore.isAuthenticated) {
            router.push('/characters');
        }
    }, [appStore.isAuthenticated, router]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        await appStore.login(username, password);
    };

    return (
        <Layout>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 4rem)' }}>
                <h1 className='main-page-heading text-gradient green-blue'>Welcome to the Rick and Morty App</h1>
                <div className='card' style={{ maxWidth: '448px', width: '100%' }}>
                    <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '1.5rem', color: 'var(--text-white)' }}>Login</h2>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label
                                htmlFor='username'
                                style={{ display: 'block', color: 'var(--text-gray-300)', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>
                                Username
                            </label>
                            <input
                                type='text'
                                id='username'
                                className='input-field'
                                placeholder='Enter your username'
                                value={username}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label
                                htmlFor='password'
                                style={{ display: 'block', color: 'var(--text-gray-300)', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>
                                Password
                            </label>
                            <input
                                type='password'
                                id='password'
                                className='input-field'
                                placeholder='Enter your password'
                                value={password}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button type='submit' className='btn-primary' disabled={appStore.authLoading}>
                            {appStore.authLoading ? 'Logging in...' : 'Login'}
                        </button>
                        {appStore.authError && <p className='error-message'>{appStore.authError}</p>}
                        <p className='info-message'>Try: username `user` | password `password`</p>
                    </form>
                </div>
            </div>
        </Layout>
    );
});

export default LoginPage;