import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import PostQueryForm from '../components/PostQueryForm';

const PageContainer = styled.div`
  min-height: 100vh;
`;

const Content = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: var(--spacing-2xl) var(--spacing-xl);
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: var(--spacing-2xl);
`;

const Title = styled(motion.h1)`
  font-size: 2.5rem;
  margin-bottom: var(--spacing-sm);
  
  span {
    color: var(--color-primary);
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.125rem;
  color: var(--color-gray);
`;

const FormContainer = styled(motion.div)`
  background: white;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  padding: var(--spacing-2xl);
`;

const PostQueryPage = () => {
  return (
    <PageContainer>
      <Navbar />
      <Content>
        <Header>
          <Title
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Ask a <span>Question</span>
          </Title>
          <Subtitle
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Get help from your peers and teachers
          </Subtitle>
        </Header>

        <FormContainer
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <PostQueryForm />
        </FormContainer>
      </Content>
    </PageContainer>
  );
};

export default PostQueryPage;
