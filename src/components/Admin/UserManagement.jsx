import React, { useState, useEffect } from 'react';
import { getFirestore, collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const db = getFirestore();
  const auth = getAuth();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const querySnapshot = await getDocs(collection(db, 'users'));
      const userList = [];
      querySnapshot.forEach((doc) => {
        userList.push({ id: doc.id, ...doc.data() });
      });
      setUsers(userList);
    } catch (err) {
      setError('Failed to fetch users. Ensure you have superadmin privileges.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateUserRole = async (userId, newRole) => {
    try {
      setError(null);
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, { role: newRole });
      
      // Update local UI state
      setUsers(users.map(user => 
        user.id === userId ? { ...user, role: newRole } : user
      ));
    } catch (err) {
      setError(`Failed to update role for user ${userId}.`);
      console.error(err);
    }
  };

  if (loading) return <div>Loading user database...</div>;

  return (
    <div className="admin-user-management" style={{ padding: '20px', backgroundColor: '#1a1a1a', color: '#fff' }}>
      <h2>Admin Control: User Roles</h2>
      {error && <div style={{ color: '#ff4444', marginBottom: '10px' }}>{error}</div>}
      
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #444', textAlign: 'left' }}>
            <th style={{ padding: '10px' }}>Player ID</th>
            <th style={{ padding: '10px' }}>Current Role</th>
            <th style={{ padding: '10px' }}>Assign New Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} style={{ borderBottom: '1px solid #333' }}>
              <td style={{ padding: '10px' }}>{user.id} {auth.currentUser?.uid === user.id ? '(You)' : ''}</td>
              <td style={{ padding: '10px' }}>{user.role || 'player'}</td>
              <td style={{ padding: '10px' }}>
                <select 
                  value={user.role || 'player'} 
                  onChange={(e) => updateUserRole(user.id, e.target.value)}
                  disabled={auth.currentUser?.uid === user.id}
                  style={{ padding: '5px', backgroundColor: '#333', color: '#fff', border: 'none' }}
                >
                  <option value="player">Player</option>
                  <option value="designer">Designer</option>
                  <option value="admin">Admin</option>
                  <option value="superadmin">Super Admin</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}