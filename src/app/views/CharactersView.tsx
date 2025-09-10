'use client';

import { observer } from 'mobx-react-lite';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import CharacterGrid from '../components/CharacterGrid';
import Layout from '../components/Layout';
import { mvcStore } from '../stores/MVCStore';

const CharactersView: React.FC = observer(() => {
    const router = useRouter();
    const { authModel, characterModel, authController, characterController } = mvcStore;

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('authToken');
            if (!authModel.isAuthenticated && !token) {
                router.push('/');
            }
        }
    }, [authModel.isAuthenticated, router]);

    useEffect(() => {
        if (authModel.isAuthenticated && characterModel.characters.length === 0 && !characterModel.charactersLoading && !characterModel.charactersError) {
            characterController.fetchCharacters();
        }
    }, [authModel.isAuthenticated, characterModel.characters.length, characterModel.charactersLoading, characterModel.charactersError]);

    const handleLogout = () => {
        authController.logout();
        router.push('/'); 
    };

    if (!authModel.isAuthenticated) {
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

            {characterModel.charactersLoading && <p className='loading-message'>Loading characters...</p>}
            {characterModel.charactersError && <p className='error-message'>Error: {characterModel.charactersError}</p>}
            {!characterModel.charactersLoading && !characterModel.charactersError && <CharacterGrid characters={characterModel.characters} />}
        </Layout>
    );
});

export default CharactersView;