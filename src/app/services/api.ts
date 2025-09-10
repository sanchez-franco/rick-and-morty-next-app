// app/services/api.ts
import axios from 'axios';
import { Character, CharacterApiResponse } from '../types';

interface LoginResponse {
	success: boolean;
	message?: string;
	token?: string;
}

const API_BASE_URL = 'http://localhost:3001'; 

export const simulateLogin = async (username: string, password: string): Promise<LoginResponse> => {
	const response = await axios.post<LoginResponse>(`${API_BASE_URL}/auth/login`, { username, password });
	return response.data;
};

export const fetchRickAndMortyCharactersAPI = async (): Promise<Character[]> => {
	const response = await axios.get<CharacterApiResponse>(`${API_BASE_URL}/characters`);
	return response.data.results;
};
