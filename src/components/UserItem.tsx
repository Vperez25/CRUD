import type { User } from '../types/User.type';

type UserItemProps = {
    user: User;
    onEdit: (user: User) => void;
    onDelete: (id: number) => void;
};

const UserItem = ({ user, onEdit, onDelete }: UserItemProps) => {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="user-item">
            <div className="user-info">
                <h3>{user.name}</h3>
                <p className="user-email">{user.email}</p>
                <p className="user-date">Creado: {formatDate(user.created)}</p>
            </div>
            <div className="user-actions">
                <button 
                    onClick={() => onEdit(user)} 
                    className="btn btn-edit"
                >
                    Editar
                </button>
                <button 
                    onClick={() => onDelete(user.id)} 
                    className="btn btn-delete"
                >
                    Eliminar
                </button>
            </div>
        </div>
    );
};

export default UserItem;
