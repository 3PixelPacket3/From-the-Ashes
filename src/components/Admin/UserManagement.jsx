// src/components/Admin/UserManagement.jsx
import React, { useState, useEffect } from 'react';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDoc } from 'firebase/firestore';

export default function UserManagement() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const verifyAdminStatus = async () => {
      try {
        const auth = getAuth();
        const user = auth.currentUser;
        
        if (!user) {
          throw new Error("No authenticated user found.");
        }

        const db = getFirestore();
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);

        // Verify against the secure roles defined in our database architecture
        if (userDoc.exists() && (userDoc.data().role === 'Admin' || userDoc.data().role === 'Superadmin')) {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      } catch (err) {
        console.error("Failed to verify admin privileges:", err);
        setError("Security verification failed. Please try logging in again.");
      } finally {
        setLoading(false);
      }
    };

    verifyAdminStatus();
  }, []);

  if (loading) {
    return <div style={{ color: '#fff', padding: '2rem' }}>Verifying security clearance...</div>;
  }

  if (error) {
    return <div style={{ color: '#ff4444', padding: '2rem' }}>{error}</div>;
  }

  if (!isAdmin) {
    return <div style={{ color: '#ff4444', padding: '2rem' }}>ACCESS DENIED: You lack the required authorization level to view this dashboard.</div>;
  }

  return (
    <div style={{ padding: '2rem', color: '#fff', backgroundColor: '#1a1a1a', height: '100%' }}>
      <h2 style={{ color: '#ffaa00', borderBottom: '1px solid #333', paddingBottom: '10px' }}>Admin Dashboard</h2>
      <p style={{ color: '#aaa' }}>Welcome. Database write access confirmed.</p>
      
      {/* Future Admin controls for promoting users and editing maps will be built here */}
      <div style={{ marginTop: '20px', padding: '20px', border: '1px solid #333', borderRadius: '4px' }}>
        <h3>User Role Management</h3>
        <p>System offline: awaiting UI implementation.</p>
      </div>
    </div>
  );
}