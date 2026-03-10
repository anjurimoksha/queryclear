import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import styled from 'styled-components';
import { LogIn, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';

const LoginContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: var(--spacing-xl);
`;

const LoginForm = styled.form`
  background: var(--color-white);
  padding: var(--spacing-xl);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  width: 100%;
  max-width: 450px;
  text-align: center;
`;

const Title = styled.h2`
  font-family: var(--font-primary);
  color: var(--color-dark);
  margin-bottom: var(--spacing-lg);
`;

const InputGroup = styled.div`
  margin-bottom: var(--spacing-lg);
  text-align: left;
`;

const Label = styled.label`
  display: block;
  font-weight: 500;
  margin-bottom: var(--spacing-sm);
  color: var(--color-gray);
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid var(--color-gray-light);
  border-radius: var(--radius-md);
  font-size: 1rem;
  transition: border-color var(--transition-base), box-shadow var(--transition-base);

  &:focus {
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px rgba(167, 139, 250, 0.25);
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 0.85rem 1.5rem;
  background: var(--color-accent);
  color: var(--color-white);
  font-size: 1rem;
  font-weight: 600;
  border-radius: var(--radius-md);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  
  &:hover {
    background: #9a78f0;
  }

  &:disabled {
    background: var(--color-gray-light);
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.div`
  background: rgba(239, 68, 68, 0.1);
  color: #c02a2a;
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-lg);
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
`;

const MetaLink = styled.div`
  margin-top: var(--spacing-lg);
  color: var(--color-gray);
  
  a {
    color: var(--color-accent);
    font-weight: 500;
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // This is the auth context from AuthContext.jsx
  const auth = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // 1. Call the API to log in
      const response = await authAPI.login({ username, password });
      
      // 2. Extract the data from the response
      const data = response.data;

      // 3. THIS IS THE FIX: Call the login function from AuthContext
      // This saves the user and token to localStorage
      auth.login(
        { 
          id: data.id, 
          username: data.username, 
          email: data.email, 
          role: data.role, 
          confidenceScore: data.confidenceScore 
        }, 
        data.token
      );
      
      // 4. The login function will handle navigation
      // (No need to navigate here, AuthContext does it)

    } catch (err) {
      const message = err.response?.data?.error || 'Login failed. Please try again.';
      setError(message);
      setIsLoading(false);
    }
    // No need for setIsLoading(false) here, as the component will navigate away
  };

  return (
    <>
      <Navbar />
      <LoginContainer>
        <LoginForm onSubmit={handleSubmit}>
          <Title>Welcome Back</Title>
          
          {error && (
            <ErrorMessage>
              <AlertCircle size={18} />
              <span>{error}</span>
            </ErrorMessage>
          )}

          <InputGroup>
            <Label htmlFor="username">Username</Label>
            <Input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </InputGroup>

          <InputGroup>
            <Label htmlFor="password">Password</Label>
            <Input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </InputGroup>

          <Button type="submit" disabled={isLoading}>
            <LogIn size={18} />
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>

          <MetaLink>
            Don't have an account? <Link to="/register">Sign up</Link>
          </MetaLink>
        </LoginForm>
      </LoginContainer>
    </>
  );
};

export default LoginPage;