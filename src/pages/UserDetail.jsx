import { useParams, Link } from "react-router-dom";

function UserDetail() {
    const { id } = useParams();

    const users = [
        { id: 1, name: "John Doe", email: "john@example.com" },
        { id: 2, name: "Jane Smith", email: "jane@example.com" },
        { id: 3, name: "Sam Wilson", email: "sam@example.com" }
    ];

    const user = users.find((u) => u.id === parseInt(id));

    if (!user) {
        return <h2>User not found</h2>;
    }

    return (
        <div className="card">
            <h2>User Detail</h2>

            <p><b>ID:</b> {user.id}</p>
            <p><b>Name:</b> {user.name}</p>
            <p><b>Email:</b> {user.email}</p>

            <br />

            <Link to="/users" className="btn-link">
                Go Back
            </Link>
        </div>
    );
}

export default UserDetail;