import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { MessageCircle, Users, TrendingUp, Award } from 'lucide-react';

const LandingContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  padding: var(--spacing-lg) var(--spacing-2xl);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow-sm);
`;

const Logo = styled.h1`
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--color-dark);
  
  span {
    color: var(--color-primary);
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: var(--spacing-lg);
`;

const NavButton = styled.button`
  padding: var(--spacing-sm) var(--spacing-lg);
  background: ${props => props.$primary ? 'var(--color-primary)' : 'transparent'};
  color: ${props => props.$primary ? 'white' : 'var(--color-dark)'};
  border: ${props => props.$primary ? 'none' : '2px solid var(--color-primary)'};
  border-radius: var(--radius-lg);
  font-weight: 600;
  
  &:hover {
    background: ${props => props.$primary ? 'var(--color-accent)' : 'var(--color-primary)'};
    color: white;
    transform: translateY(-2px);
  }
`;

const HeroSection = styled.section`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: var(--spacing-3xl) var(--spacing-xl);
  background: linear-gradient(135deg, rgba(197, 179, 255, 0.1) 0%, rgba(141, 201, 242, 0.1) 100%);
`;

const HeroTitle = styled(motion.h1)`
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: var(--spacing-lg);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled(motion.p)`
  font-size: 1.25rem;
  color: var(--color-gray);
  max-width: 600px;
  margin-bottom: var(--spacing-2xl);
`;

const CTAButton = styled(motion.button)`
  padding: var(--spacing-md) var(--spacing-2xl);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  color: white;
  border: none;
  border-radius: var(--radius-xl);
  font-size: 1.125rem;
  font-weight: 600;
  box-shadow: var(--shadow-lg);
  
  &:hover {
    box-shadow: var(--shadow-xl);
    transform: translateY(-3px);
  }
`;

const FeaturesSection = styled.section`
  padding: var(--spacing-3xl) var(--spacing-xl);
  background: white;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-xl);
  max-width: 1200px;
  margin: 0 auto;
`;

const FeatureCard = styled(motion.div)`
  padding: var(--spacing-xl);
  background: linear-gradient(135deg, rgba(197, 179, 255, 0.05), rgba(141, 201, 242, 0.05));
  border-radius: var(--radius-xl);
  text-align: center;
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-xl);
  }
`;

const FeatureIcon = styled.div`
  width: 60px;
  height: 60px;
  margin: 0 auto var(--spacing-md);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const FeatureTitle = styled.h3`
  margin-bottom: var(--spacing-sm);
  font-size: 1.25rem;
`;

const FeatureDescription = styled.p`
  color: var(--color-gray);
`;

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <MessageCircle size={30} />,
      title: 'Ask Questions',
      description: 'Post your queries and get answers from peers and teachers',
    },
    {
      icon: <Users size={30} />,
      title: 'Collaborate',
      description: 'Work together with your classmates to solve problems',
    },
    {
      icon: <TrendingUp size={30} />,
      title: 'Track Progress',
      description: 'Monitor your confidence score as you learn and help others',
    },
    {
      icon: <Award size={30} />,
      title: 'Earn Recognition',
      description: 'Get rewarded for asking great questions and providing helpful answers',
    },
  ];

  return (
    <LandingContainer>
      <Header>
        <Logo>Query<span>Clear</span></Logo>
        <Nav>
          <NavButton onClick={() => navigate('/login')}>Login</NavButton>
          <NavButton $primary onClick={() => navigate('/register')}>Get Started</NavButton>
        </Nav>
      </Header>

      <HeroSection>
        <HeroTitle
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Learn Together, Grow Together
        </HeroTitle>
        <HeroSubtitle
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          A collaborative Q&A platform where students ask, answer, and build confidence together
        </HeroSubtitle>
        <CTAButton
          onClick={() => navigate('/register')}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Start Learning Now
        </CTAButton>
      </HeroSection>

      <FeaturesSection>
        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <FeatureIcon>{feature.icon}</FeatureIcon>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </FeaturesSection>
    </LandingContainer>
  );
};

export default LandingPage;
