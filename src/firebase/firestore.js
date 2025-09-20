import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './config';

// Add a document to a collection
export const addDocument = async (collectionName, data) => {
  try {
    const docRef = await addDoc(collection(db, collectionName), {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return {
      success: true,
      id: docRef.id
    };
  } catch (error) {
    console.error('Error adding document:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Get a single document
export const getDocument = async (collectionName, docId) => {
  try {
    const docRef = doc(db, collectionName, docId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return {
        success: true,
        data: { id: docSnap.id, ...docSnap.data() }
      };
    } else {
      return {
        success: false,
        error: 'Document not found'
      };
    }
  } catch (error) {
    console.error('Error getting document:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Get all documents from a collection
export const getDocuments = async (collectionName, constraints = []) => {
  try {
    let q = collection(db, collectionName);
    
    // Apply constraints if provided
    if (constraints.length > 0) {
      q = query(collection(db, collectionName), ...constraints);
    }
    
    const querySnapshot = await getDocs(q);
    const documents = [];
    
    querySnapshot.forEach((doc) => {
      documents.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    return {
      success: true,
      data: documents
    };
  } catch (error) {
    console.error('Error getting documents:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Update a document
export const updateDocument = async (collectionName, docId, data) => {
  try {
    const docRef = doc(db, collectionName, docId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp()
    });
    
    return {
      success: true
    };
  } catch (error) {
    console.error('Error updating document:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Delete a document
export const deleteDocument = async (collectionName, docId) => {
  try {
    await deleteDoc(doc(db, collectionName, docId));
    return {
      success: true
    };
  } catch (error) {
    console.error('Error deleting document:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Real-time listener for documents
export const subscribeToCollection = (collectionName, callback, constraints = []) => {
  try {
    let q = collection(db, collectionName);
    
    if (constraints.length > 0) {
      q = query(collection(db, collectionName), ...constraints);
    }
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const documents = [];
      querySnapshot.forEach((doc) => {
        documents.push({
          id: doc.id,
          ...doc.data()
        });
      });
      callback(documents);
    });
    
    return unsubscribe;
  } catch (error) {
    console.error('Error setting up real-time listener:', error);
    return null;
  }
};

// Query helpers
export const queryHelpers = {
  where: (field, operator, value) => where(field, operator, value),
  orderBy: (field, direction = 'asc') => orderBy(field, direction),
  limit: (count) => limit(count)
};
