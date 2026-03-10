import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Users, MessageSquare, CheckCircle, TrendingUp, Inbox, Clock3, Award, Tag } from 'lucide-react';
import Navbar from '../components/Navbar';
import AnalyticsDashboard from '../components/AnalyticsDashboard';
import { analyticsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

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
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-2xl);
`;

const StatCard = styled(motion.div)`
  background: white;
  padding: var(--spacing-xl);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
`;

const StatHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const StatIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const StatValue = styled.h3`
  font-size: 2.5rem;
  font-weight: 700;
`;

const StatLabel = styled.p`
  color: var(--color-gray);
  font-size: 0.875rem;
  margin-top: var(--spacing-xs);
`;

const StatChange = styled.span`
  font-size: 0.875rem;
  color: ${props => props.$positive ? 'var(--color-success)' : 'var(--color-danger)'};
  font-weight: 600;
`;

const Section = styled.section`
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-2xl);
`;

const SectionTitle = styled.h2`
  font-size: 1.75rem;
  margin-bottom: var(--spacing-xl);
`;

const TwoColumnGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: var(--spacing-xl);
  margin-top: var(--spacing-2xl);
`;

const ListCard = styled(motion.div)`
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-xl);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
`;

const ListHeader = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
`;

const ListTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
`;

const ListBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
`;

const ListItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--spacing-md);
`;

const ItemContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
`;

const ItemTitle = styled.span`
  font-weight: 600;
  color: var(--color-dark);
`;

const ItemMeta = styled.span`
  font-size: 0.875rem;
  color: var(--color-gray);
`;

const ItemBadge = styled.span`
  padding: var(--spacing-xs) var(--spacing-sm);
  background: var(--color-gray-light);
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-dark);
  white-space: nowrap;
`;

const EmptyList = styled.div`
  padding: var(--spacing-lg);
  text-align: center;
  color: var(--color-gray);
  font-size: 0.95rem;
`;

const TeacherDashboard = () => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await analyticsAPI.getDashboard();
      setAnalytics(response.data);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      icon: <MessageSquare size={24} />,
      label: 'Total Questions',
      value: analytics?.totalQueries ?? 0,
      change: `+${analytics?.queriesThisWeek ?? 0} this week`,
      positive: true,
    },
    {
      icon: <CheckCircle size={24} />,
      label: 'Answers Submitted',
      value: analytics?.totalAnswers ?? 0,
      change: `+${analytics?.answersThisWeek ?? 0} this week`,
      positive: true,
    },
    {
      icon: <Users size={24} />,
      label: 'Active Students',
      value: analytics?.activeStudents ?? 0,
      change: `${analytics?.activeTeachers ?? 0} teachers collaborating`,
      positive: true,
    },
    {
      icon: <TrendingUp size={24} />,
      label: 'Pending Queries',
      value: analytics?.unresolvedQueriesCount ?? 0,
      change: `${analytics?.resolvedQueriesCount ?? 0} resolved overall`,
      positive: (analytics?.unresolvedQueriesCount ?? 0) === 0,
    },
  ];

  const pendingQueries = analytics?.pendingQueries ?? [];
  const recentQueries = analytics?.recentQueries ?? [];
  const recentAnswers = analytics?.recentAnswers ?? [];
  const topContributors = analytics?.topContributors ?? [];
  const topTags = analytics?.topTags ?? [];

  return (
    <DashboardContainer>
      <Navbar />
      <Content>
        <Header>
          <WelcomeText>
            Teacher Dashboard, <span>{user?.username}</span>
          </WelcomeText>
          <Subtitle>Monitor student activity and engagement</Subtitle>
        </Header>

        <StatsGrid>
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <StatHeader>
                <StatIcon>{stat.icon}</StatIcon>
              </StatHeader>
              <div>
                <StatValue>{loading ? '...' : stat.value}</StatValue>
                <StatLabel>{stat.label}</StatLabel>
              </div>
              <StatChange $positive={stat.positive}>{stat.change}</StatChange>
            </StatCard>
          ))}
        </StatsGrid>

        <Section>
          <SectionTitle>Analytics Overview</SectionTitle>
          <AnalyticsDashboard analytics={analytics} />
        </Section>

        <TwoColumnGrid>
          <ListCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ListHeader>
              <Inbox size={20} color="var(--color-primary)" />
              <ListTitle>Pending Queries</ListTitle>
            </ListHeader>
            {loading ? (
              <EmptyList>Loading pending queries...</EmptyList>
            ) : pendingQueries.length === 0 ? (
              <EmptyList>Everything is resolved right now 🎉</EmptyList>
            ) : (
              <ListBody>
                {pendingQueries.map((query) => (
                  <ListItem key={query.id}>
                    <ItemContent>
                      <ItemTitle>{query.title}</ItemTitle>
                      <ItemMeta>
                        {query.authorUsername} • {new Date(query.createdAt).toLocaleDateString()} • {query.answerCount} answers
                      </ItemMeta>
                    </ItemContent>
                    <ItemBadge>{query.tags?.slice(0, 2).join(', ') || 'No tags'}</ItemBadge>
                  </ListItem>
                ))}
              </ListBody>
            )}
          </ListCard>

          <ListCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <ListHeader>
              <Clock3 size={20} color="var(--color-secondary)" />
              <ListTitle>Recent Queries</ListTitle>
            </ListHeader>
            {loading ? (
              <EmptyList>Loading recent queries...</EmptyList>
            ) : recentQueries.length === 0 ? (
              <EmptyList>No queries found.</EmptyList>
            ) : (
              <ListBody>
                {recentQueries.map((query) => (
                  <ListItem key={query.id}>
                    <ItemContent>
                      <ItemTitle>{query.title}</ItemTitle>
                      <ItemMeta>
                        {query.authorUsername} • {new Date(query.createdAt).toLocaleDateString()} • {query.isResolved ? 'Resolved' : 'Open'}
                      </ItemMeta>
                    </ItemContent>
                    <ItemBadge>{query.upvotes} upvotes</ItemBadge>
                  </ListItem>
                ))}
              </ListBody>
            )}
          </ListCard>
        </TwoColumnGrid>

        <TwoColumnGrid>
          <ListCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <ListHeader>
              <Award size={20} color="var(--color-primary)" />
              <ListTitle>Top Contributors</ListTitle>
            </ListHeader>
            {loading ? (
              <EmptyList>Loading contributors...</EmptyList>
            ) : topContributors.length === 0 ? (
              <EmptyList>No answers submitted yet.</EmptyList>
            ) : (
              <ListBody>
                {topContributors.map((contributor) => (
                  <ListItem key={contributor.username}>
                    <ItemContent>
                      <ItemTitle>{contributor.username}</ItemTitle>
                      <ItemMeta>{contributor.role?.replace('ROLE_', '') || 'Member'}</ItemMeta>
                    </ItemContent>
                    <ItemBadge>{contributor.answerCount} answers</ItemBadge>
                  </ListItem>
                ))}
              </ListBody>
            )}
          </ListCard>

          <ListCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <ListHeader>
              <Tag size={20} color="var(--color-secondary)" />
              <ListTitle>Trending Tags</ListTitle>
            </ListHeader>
            {loading ? (
              <EmptyList>Loading tags...</EmptyList>
            ) : topTags.length === 0 ? (
              <EmptyList>No tags to display.</EmptyList>
            ) : (
              <ListBody>
                {topTags.map((tagStat) => (
                  <ListItem key={tagStat.tag}>
                    <ItemContent>
                      <ItemTitle>#{tagStat.tag}</ItemTitle>
                    </ItemContent>
                    <ItemBadge>{tagStat.count} queries</ItemBadge>
                  </ListItem>
                ))}
              </ListBody>
            )}
          </ListCard>
        </TwoColumnGrid>
      </Content>
    </DashboardContainer>
  );
};

export default TeacherDashboard;
