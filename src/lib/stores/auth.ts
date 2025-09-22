import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export interface User {
	id: string;
	email: string;
	role: 'ADMIN' | 'EDITOR' | 'VIEWER';
}

export interface Session {
	id: string;
	userId: string;
}

interface AuthState {
	user: User | null;
	session: Session | null;
	isLoading: boolean;
	isAuthenticated: boolean;
}

const initialState: AuthState = {
	user: null,
	session: null,
	isLoading: true,
	isAuthenticated: false
};

function createAuthStore() {
	const { subscribe, set, update } = writable<AuthState>(initialState);

	return {
		subscribe,
		login: (user: User, session: Session) => {
			update(state => ({
				...state,
				user,
				session,
				isAuthenticated: true,
				isLoading: false
			}));
		},
		logout: () => {
			update(state => ({
				...state,
				user: null,
				session: null,
				isAuthenticated: false,
				isLoading: false
			}));
		},
		setLoading: (loading: boolean) => {
			update(state => ({
				...state,
				isLoading: loading
			}));
		},
		initialize: (user: User | null, session: Session | null) => {
			update(state => ({
				...state,
				user,
				session,
				isAuthenticated: !!user,
				isLoading: false
			}));
		},
		reset: () => {
			set(initialState);
		}
	};
}

export const auth = createAuthStore();

// Initialize auth state on client side
if (browser) {
	auth.setLoading(true);
}
