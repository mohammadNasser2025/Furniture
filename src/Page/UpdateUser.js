import React from 'react';
import SiteBar from '../component/SiteBar';
import '../Style/UpdateUser.css'; // Optional: For styling

function UpdateUser() {
  return (
    <div className="Users">
      <SiteBar />
      <div className="main-content">
        <h2>Update User</h2>
        <form className="update-user-form" >
          <label>
            Name:
            <input type="text" name="name"/>
          </label>

          <label>
            Email:
            <input type="email"name="email"/>
          </label>

          <label>
            Phone:
            <input type="text"name="phone"/>
          </label>

          <button type="submit">Update</button>
        </form>
      </div>
    </div>
  );
}

export default UpdateUser;
