// src/pages/UserProfile.jsx
import { useParams } from 'react-router';

export default function UserProfile() {
  const { id } = useParams();
  return <h1>User Profile ID: {id}</h1>;
}
