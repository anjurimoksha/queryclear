import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Search, Plus, BarChart2, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Nav = styled.nav`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow-md);
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const NavContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: var(--spacing-md) var(--spacing-xl);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: 700;
  font-family: var(--font-primary);
  color: var(--color-dark);
  
  span {
    color: var(--color-primary);
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  color: var(--color-dark);
  font-weight: 500;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
  
  &:hover {
    background: var(--color-gray-light);
    color: var(--color-primary);
  }
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const UserInfo = styled.div`
  text-align: right;
`;

const Username = styled.div`
  font-weight: 600;
  color: var(--color-dark);
`;

const Role = styled.div`
  font-size: 0.75rem;
  color: var(--color-gray);
  text-transform: capitalize;
`;

const LogoutButton = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-lg);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-weight: 600;
`;

const MobileMenuButton = styled.button`
  display: none;
  background: transparent;
  color: var(--color-dark);
  padding: var(--spacing-sm);
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenu = styled(motion.div)`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 280px;
  background: white;
  box-shadow: var(--shadow-xl);
  padding: var(--spacing-xl);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  z-index: 2000;
`;

const MobileMenuHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
`;

const CloseButton = styled.button`
  background: transparent;
  color: var(--color-dark);
  padding: var(--spacing-sm);
`;

const Overlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1999;
`;

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isTeacher = user?.role === 'ROLE_TEACHER';

  const navItems = [
    { to: '/queries', icon: <Search size={18} />, label: 'Explore' },
    { to: '/post-query', icon: <Plus size={18} />, label: 'Ask Question' },
  ];

  if (isTeacher) {
    navItems.push({ to: '/dashboard/teacher', icon: <BarChart2 size={18} />, label: 'Dashboard' });
  } else {
    navItems.push({ to: '/dashboard/student', icon: <Home size={18} />, label: 'Dashboard' });
  }

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  return (
    <>
      <Nav>
        <NavContainer>
          <Logo to="/">
            Query<span>Clear</span>
          </Logo>

          {isAuthenticated && (
            <>
              <NavLinks>
                {navItems.map((item) => (
                  <NavLink key={item.to} to={item.to}>
                    {item.icon}
                    {item.label}
                  </NavLink>
                ))}
              </NavLinks>

              <UserSection>
                <UserInfo>
                  <Username>{user?.username}</Username>
                  <Role>{user?.role?.replace('ROLE_', '')}</Role>
                </UserInfo>
                <LogoutButton
                  onClick={handleLogout}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <LogOut size={18} />
                  Logout
                </LogoutButton>
              </UserSection>

              <MobileMenuButton onClick={() => setMobileMenuOpen(true)}>
                <Menu size={24} />
              </MobileMenuButton>
            </>
          )}
        </NavContainer>
      </Nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <Overlay
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <MobileMenu
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween' }}
            >
              <MobileMenuHeader>
                <Logo to="/" onClick={() => setMobileMenuOpen(false)}>
                  Query<span>Clear</span>
                </Logo>
                <CloseButton onClick={() => setMobileMenuOpen(false)}>
                  <X size={24} />
                </CloseButton>
              </MobileMenuHeader>

              {user && (
                <UserInfo style={{ textAlign: 'left', marginBottom: 'var(--spacing-lg)' }}>
                  <Username>{user.username}</Username>
                  <Role>{user.role?.replace('ROLE_', '')}</Role>
                </UserInfo>
              )}

              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.icon}
                  {item.label}
                </NavLink>
              ))}

              <LogoutButton
                onClick={handleLogout}
                whileTap={{ scale: 0.95 }}
                style={{ marginTop: 'auto' }}
              >
                <LogOut size={18} />
                Logout
              </LogoutButton>
            </MobileMenu>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
