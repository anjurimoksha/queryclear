import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Plus, MessageSquare, TrendingUp } from 'lucide-react';
import Navbar from '../components/Navbar';
import QueryCard from '../components/QueryCard';
import ConfidenceTracker from '../components/ConfidenceTracker';
import { useAuth } from '../context/AuthContext';
import { queryAPI } from '../services/api';

const DashboardContainer = styled.div`
  min-height: 100vh;
`;

const Content = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: var(--spacing-2xl) var(--spacing-xl);
`;

const Header = styled.div`
  margin-bottom: var(--spacing-2xl);
`;

const WelcomeText = styled.h1`
  font-size: 2.5rem;
  margin-bottom: var(--spacing-sm);
  
  span {
    color: var(--color-primary);
  }
`;

const Subtitle = styled.p`
  font-size: 1.125rem;
  color: var(--color-gray);
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-2xl);
`;

const StatCard = styled(motion.div)`
  background: white;
  padding: var(--spacing-xl);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
`;

const StatIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const StatInfo = styled.div`
  flex: 1;
`;

const StatValue = styled.h3`
  font-size: 2rem;
  margin-bottom: var(--spacing-xs);
`;

const StatLabel = styled.p`
  color: var(--color-gray);
  font-size: 0.875rem;
`;

const Section = styled.section`
  margin-bottom: var(--spacing-2xl);
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
`;

const SectionTitle = styled.h2`
  font-size: 1.75rem;
`;

const PostButton = styled(motion.button)`
  padding: var(--spacing-md) var(--spacing-xl);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  color: white;
  border: none;
  border-radius: var(--radius-lg);
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
`;

const QueriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: var(--spacing-lg);
`;

const EmptyState = styled.div`
  text-align: center;
  padding: var(--spacing-3xl);
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
`;

const EmptyIcon = styled.div`
  font-size: 4rem;
  margin-bottom: var(--spacing-lg);
  opacity: 0.5;
`;

const EmptyText = styled.p`
  color: var(--color-gray);
  font-size: 1.125rem;
`;

const StudentDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [myQueries, setMyQueries] = useState([]);
  const [recentQueries, setRecentQueries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      // Fetch user's queries
      const userQueriesResponse = await queryAPI.getUserQueries(user.username);
      setMyQueries(userQueriesResponse.data);

      // Fetch recent queries from all users
      const allQueriesResponse = await queryAPI.getAllQueries();
      setRecentQueries(allQueriesResponse.data.slice(0, 6));
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardContainer>
      <Navbar />
      <Content>
        <Header>
          <WelcomeText>
            Welcome back, <span>{user?.username}</span>!
          </WelcomeText>
          <Subtitle>Continue your learning journey</Subtitle>
        </Header>

        <StatsGrid>
          <StatCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <StatIcon>
              <TrendingUp size={28} />
            </StatIcon>
            <StatInfo>
              <StatValue>{user?.confidenceScore || 0}</StatValue>
              <StatLabel>Confidence Score</StatLabel>
            </StatInfo>
          </StatCard>

          <StatCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <StatIcon>
              <MessageSquare size={28} />
            </StatIcon>
            <StatInfo>
              <StatValue>{myQueries.length}</StatValue>
              <StatLabel>My Questions</StatLabel>
            </StatInfo>
          </StatCard>

          <ConfidenceTracker score={user?.confidenceScore || 0} />
        </StatsGrid>

        <Section>
          <SectionHeader>
            <SectionTitle>My Questions</SectionTitle>
            <PostButton
              onClick={() => navigate('/post-query')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus size={20} />
              Ask Question
            </PostButton>
          </SectionHeader>

          {loading ? (
            <EmptyState>
              <EmptyText>Loading...</EmptyText>
            </EmptyState>
          ) : myQueries.length > 0 ? (
            <QueriesGrid>
              {myQueries.map((query) => (
                <QueryCard key={query.id} query={query} />
              ))}
            </QueriesGrid>
          ) : (
            <EmptyState>
              <EmptyIcon>📝</EmptyIcon>
              <EmptyText>You haven't asked any questions yet</EmptyText>
            </EmptyState>
          )}
        </Section>

        <Section>
          <SectionHeader>
            <SectionTitle>Recent Questions</SectionTitle>
            <PostButton
              onClick={() => navigate('/queries')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All
            </PostButton>
          </SectionHeader>

          {recentQueries.length > 0 ? (
            <QueriesGrid>
              {recentQueries.map((query) => (
                <QueryCard key={query.id} query={query} />
              ))}
            </QueriesGrid>
          ) : (
            <EmptyState>
              <EmptyText>No recent questions</EmptyText>
            </EmptyState>
          )}
        </Section>
      </Content>
    </DashboardContainer>
  );
};

export default StudentDashboard;
