import type { User } from '../types/User.type';
import UserItem from './UserItem';

type UserListProps = {
    users: User[];
    onEdit: (user: User) => void;
    onDelete: (id: number) => void;
};

const UserList = ({ users, onEdit, onDelete }: UserListProps) => {
    if (users.length === 0) {
        return (
            <div className="user-list-empty">
                <p>No hay usuarios registrados. ¡Agrega el primero!</p>
            </div>
        );
    }

    return (
        <div className="user-list">
            {users.map((user) => (
                <UserItem
                    key={user.id}
                    user={user}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
};

export default UserList;
