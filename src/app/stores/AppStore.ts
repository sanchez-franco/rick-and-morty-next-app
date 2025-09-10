import { makeAutoObservable } from 'mobx';
import { Character } from '../types';
import { fetchRickAndMortyCharactersAPI, simulateLogin } from '../services/api';

class AppStore {
  // Auth state
  isAuthenticated = false;
  authToken: string | null = null;
  authLoading = false;
  authError: string | null = null;

  // Characters state
  characters: Character[] = [];
  charactersLoading = false;
  charactersError: string | null = null;

  constructor() {
    makeAutoObservable(this);
    this.initializeAuth();
  }

  initializeAuth() {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('authToken');
      if (token) {
        this.isAuthenticated = true;
        this.authToken = token;
      }
    }
  }

  async login(username: string, password: string): Promise<boolean> {
    this.authLoading = true;
    this.authError = null;
    
    try {
      const response = await simulateLogin(username, password);
      if (response.success && response.token) {
        localStorage.setItem('authToken', response.token);
        this.isAuthenticated = true;
        this.authToken = response.token;
        this.authLoading = false;
        return true;
      } else {
        this.authError = response.message || 'Login failed';
        this.isAuthenticated = false;
        this.authToken = null;
        this.authLoading = false;
        return false;
      }
    } catch (error) {
      this.authError = 'Login failed';
      this.authLoading = false;
      return false;
    }
  }

  logout() {
    localStorage.removeItem('authToken');
    this.isAuthenticated = false;
    this.authToken = null;
    this.authError = null;
  }

  async fetchCharacters() {
    this.charactersLoading = true;
    this.charactersError = null;
    
    try {
      const fetchedCharacters = await fetchRickAndMortyCharactersAPI();
      this.characters = fetchedCharacters;
      this.charactersLoading = false;
    } catch (error) {
      this.charactersError = error instanceof Error ? error.message : 'Failed to fetch characters';
      this.charactersLoading = false;
    }
  }
}

export const appStore = new AppStore();