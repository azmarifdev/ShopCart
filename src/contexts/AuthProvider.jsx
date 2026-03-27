/* eslint-disable react/prop-types */
import React from 'react';
import { createContext } from 'react';
import { GoogleAuthProvider, createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { useState } from 'react';
import { useEffect } from 'react';
import app, { isFirebaseConfigured } from '../firebase/firebase.config';

export const AuthContext = createContext();
const auth = isFirebaseConfigured && app ? getAuth(app) : null;
const googleProvider = auth ? new GoogleAuthProvider() : null;

const firebaseNotConfiguredError = () =>
  Promise.reject(
    new Error(
      "Firebase authentication is not configured. Please set valid VITE_* Firebase environment variables."
    )
  );

const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const createUser = (email, password) => {
        if (!auth) return firebaseNotConfiguredError();
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const signUpWithGmail = () => {
        if (!auth || !googleProvider) return firebaseNotConfiguredError();
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
    }

    const login = (email, password) =>{
        if (!auth) return firebaseNotConfiguredError();
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    }

    const logOut = () =>{
        if (!auth) return Promise.resolve();
        localStorage.removeItem('genius-token');
        return signOut(auth);
    }

    useEffect( () =>{
        if (!auth) {
            setLoading(false);
            return;
        }
        const unsubscribe = onAuthStateChanged(auth, currentUser =>{
            // console.log(currentUser);
            setUser(currentUser);
            setLoading(false);
        });

        return () =>{
            return unsubscribe();
        }
    }, [])

    const authInfo = {
        user, 
        loading,
        createUser, 
        login, 
        logOut,
        signUpWithGmail
    }

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
