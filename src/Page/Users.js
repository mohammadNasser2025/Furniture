import React from 'react';
import SiteBar from '../component/SiteBar';
import '../Style/Users.css'; // Make sure this matches your file path
import { FaEdit, FaTrash } from 'react-icons/fa';
import {Link} from 'react-router-dom'

function Users() {
  const users = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', Phone: '71-449-787' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', Phone: '81-653-814' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', Phone: '07-972-009' },
    
  ];
  return (
    <div className="Users">
      <SiteBar />
      <div className="main-content">
      <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.Phone}</td>
                <td className="action-buttons">
                    <Link to='/UpdateUser' className="edit-btn"><FaEdit  color=' #17a2b8'/></Link>
                    <Link className="delete-btn"><FaTrash color='#dc3545'/></Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;
