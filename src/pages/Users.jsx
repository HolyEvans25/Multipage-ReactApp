import { Link } from "react-router-dom";

function Users() {
    const users = [
        { id: 1, name: " John Doe", email: "john@example.com" },
        { id: 2, name: "Jane Smith", email: " jane@example.com" },
        { id: 3, name: "Sam Wilson", email: "sam@example.com" }
    ];

    return (
        <div className="container">
            <h2>Users List</h2>

            {users.map((user) => (
                <div className="card" key={user.id}>
                    <p>{user.name}</p>

                    <Link to={`/users/${user.id}`} className="btn-link">
                        View Details
                    </Link>
                </div>
            ))
            }
        </div >
    );
}

export default Users;