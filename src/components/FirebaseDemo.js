import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { addDocument, getDocuments, deleteDocument } from '../firebase/firestore';
import './FirebaseDemo.css';

export default function FirebaseDemo() {
  const { currentUser } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newDocument, setNewDocument] = useState({ title: '', content: '' });

  // Load documents on component mount
  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    const result = await getDocuments('documents');
    if (result.success) {
      setDocuments(result.data);
    }
    setLoading(false);
  };

  const handleAddDocument = async (e) => {
    e.preventDefault();
    if (!newDocument.title || !newDocument.content) return;

    const result = await addDocument('documents', {
      ...newDocument,
      userId: currentUser.uid,
      author: currentUser.displayName || currentUser.email
    });

    if (result.success) {
      setNewDocument({ title: '', content: '' });
      await loadDocuments(); // Refresh document list
      alert('Document added successfully!');
    } else {
      alert('Error adding document: ' + result.error);
    }
  };

  const handleDeleteDocument = async (docId) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      const result = await deleteDocument('documents', docId);
      if (result.success) {
        await loadDocuments(); // Refresh document list
        alert('Document deleted successfully!');
      } else {
        alert('Error deleting document: ' + result.error);
      }
    }
  };

  if (loading) {
    return <div className="firebase-demo">Loading...</div>;
  }

  return (
    <div className="firebase-demo">
      <h2>🗄️ Firestore Database Demo</h2>
      <p>Welcome, {currentUser.displayName || currentUser.email}!</p>

      {/* Firestore Section */}
      <div className="demo-section">
        <h3>📝 Document Management</h3>
        
        <form onSubmit={handleAddDocument} className="document-form">
          <h4>Add New Document:</h4>
          <input
            type="text"
            placeholder="Document Title"
            value={newDocument.title}
            onChange={(e) => setNewDocument({ ...newDocument, title: e.target.value })}
            required
          />
          <textarea
            placeholder="Document Content"
            value={newDocument.content}
            onChange={(e) => setNewDocument({ ...newDocument, content: e.target.value })}
            required
          />
          <button type="submit">Add Document</button>
        </form>

        <div className="documents-list">
          <h4>Your Documents:</h4>
          {documents.length === 0 ? (
            <p>No documents yet. Create your first document above!</p>
          ) : (
            <div className="documents-grid">
              {documents.map((doc) => (
                <div key={doc.id} className="document-card">
                  <h5>{doc.title}</h5>
                  <p>{doc.content}</p>
                  <div className="document-meta">
                    <small>By: {doc.author}</small>
                    <button onClick={() => handleDeleteDocument(doc.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Database Info */}
      <div className="demo-section">
        <h3>📊 Database Information</h3>
        <div className="info-grid">
          <div className="info-card">
            <h4>Total Documents</h4>
            <div className="info-value">{documents.length}</div>
          </div>
          <div className="info-card">
            <h4>Your Documents</h4>
            <div className="info-value">
              {documents.filter(doc => doc.userId === currentUser.uid).length}
            </div>
          </div>
          <div className="info-card">
            <h4>Database Status</h4>
            <div className="info-value status-active">Active</div>
          </div>
        </div>
      </div>
    </div>
  );
}
