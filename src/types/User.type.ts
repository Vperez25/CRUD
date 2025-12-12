export type User = {
    id: number;
    name: string;
    email: string;
    created: string;
}

export type UserResponse = {
    users: User[];
}

export type UserRequest = {
    user: Omit<User, 'created'>;
}

export type NewUser = Omit<User, 'id' | 'created'>;
