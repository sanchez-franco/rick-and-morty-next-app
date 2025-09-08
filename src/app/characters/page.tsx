'use client';

import { observer } from 'mobx-react-lite';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import CharacterGrid from '../components/CharacterGrid';
import Layout from '../components/Layout';
import { appStore } from '../stores/AppStore';

const CharactersPage: React.FC = observer(() => {
    const router = useRouter();

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('authToken');
            if (!appStore.isAuthenticated && !token) {
                router.push('/');
            }
        }
    }, [appStore.isAuthenticated, router]);

    useEffect(() => {
        if (appStore.isAuthenticated && appStore.characters.length === 0 && !appStore.charactersLoading && !appStore.charactersError) {
            appStore.fetchCharacters();
        }
    }, [appStore.isAuthenticated, appStore.characters.length, appStore.charactersLoading, appStore.charactersError]);

    const handleLogout = () => {
        appStore.logout();
        router.push('/'); 
    };

    if (!appStore.isAuthenticated) {
        return (
            <Layout>
                <div className='redirect-message'>
                    <p>Redirecting to login...</p>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 className='page-heading text-gradient teal-cyan'>Rick and Morty Characters</h1>
                <button onClick={handleLogout} className='btn-logout'>
                    Logout
                </button>
            </div>

            {appStore.charactersLoading && <p className='loading-message'>Loading characters...</p>}
            {appStore.charactersError && <p className='error-message'>Error: {appStore.charactersError}</p>}
            {!appStore.charactersLoading && !appStore.charactersError && <CharacterGrid characters={appStore.characters} />}
        </Layout>
    );
});

export default CharactersPage;