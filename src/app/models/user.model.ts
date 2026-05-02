export interface User {
    id: string;
    email: string;
    fullName?: string;
    avatarUrl?: string;
    lastLogin?: Date;
}

export interface AuthResponse {
    user: User | null;
    session: any;
    error?: string;
}
