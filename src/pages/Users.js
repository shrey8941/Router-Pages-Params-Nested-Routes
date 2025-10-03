import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function Users() {
    const userList = [
        { id: 1, name: "Shrey" },
        { id: 2, name: "Aman" },
        { id: 3, name: "Priya" },
    ]
    return (
        <div>
            <h1>Users List</h1>
            {userList.map((user) => (
                <p key={user.id}>
                    <Link to={`/users/${user.id}/${user.name}`}>{user.name}</Link>
                </p>
            ))}

            <hr />
            <Outlet />
        </div>
    );
}
