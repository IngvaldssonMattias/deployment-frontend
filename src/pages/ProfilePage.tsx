import { useEffect, useState } from 'react';
import { api } from '../api/axios';
import "./ProfilePage.css"

type User = {
  userId: string;
  email: string;
  username: string;
  role: string[];
}

type ProfileResponse = {
  message: string;
  user: User;
}

export default function ProfilePage() {
  const [auth, setAuth] = useState<ProfileResponse | null>(null);
  useEffect(() => {
    api.get("/users/profile").then((res) => setAuth(res.data))
    .catch(() => setAuth(null));
  }, []);

if (!auth) return <p className="loading">Loading...</p>;

return (
  <div className="profile-card">
    <h1>Profile</h1>

    <div className="profile-info">
      <p>
        <span>Username</span>
        {auth.user.username}
      </p>

      <p>
        <span>Email</span>
        {auth.user.email}
      </p>
    </div>

    <h2>Roles</h2>

    <ul className="roles-list">
      {auth.user.role.map((r) => (
        <li key={r}>{r}</li>
      ))}
    </ul>
  </div>
);
}
