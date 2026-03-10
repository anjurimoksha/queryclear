import React from 'react';
import styled from 'styled-components';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const DashboardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xl);
`;

const ChartSection = styled.div`
  background: var(--color-light);
  padding: var(--spacing-xl);
  border-radius: var(--radius-lg);
`;

const ChartTitle = styled.h3`
  font-size: 1.25rem;
  margin-bottom: var(--spacing-lg);
  color: var(--color-dark);
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: var(--spacing-xl);
`;

const EmptyState = styled.div`
  text-align: center;
  padding: var(--spacing-2xl);
  color: var(--color-gray);
`;

const AnalyticsDashboard = ({ analytics }) => {
  if (!analytics) {
    return <EmptyState>Loading analytics...</EmptyState>;
  }

  const activityData = [
    { name: 'Questions', value: analytics.totalQueries || 0 },
    { name: 'Answers', value: analytics.totalAnswers || 0 },
    { name: 'New This Week', value: (analytics.queriesThisWeek || 0) + (analytics.answersThisWeek || 0) },
  ];

  const statusData = [
    { name: 'Resolved', value: analytics.resolvedQueriesCount || 0 },
    { name: 'Unresolved', value: analytics.unresolvedQueriesCount || 0 },
  ];

  const engagementData = [
    { name: 'Students', value: analytics.activeStudents || 0 },
    { name: 'Teachers', value: analytics.activeTeachers || 0 },
  ];

  const tagData = (analytics.topTags || []).map((entry) => ({
    name: `#${entry.tag}`,
    value: entry.count,
  }));

  const COLORS = ['#C5B3FF', '#8DC9F2', '#A78BFA', '#F59E0B'];

  return (
    <DashboardContainer>
      <ChartsGrid>
        <ChartSection>
          <ChartTitle>Platform Activity</ChartTitle>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="url(#activityGradient)" />
              <defs>
                <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C5B3FF" />
                  <stop offset="100%" stopColor="#8DC9F2" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </ChartSection>

        <ChartSection>
          <ChartTitle>Community Mix</ChartTitle>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="url(#engagementGradient)" />
              <defs>
                <linearGradient id="engagementGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#A78BFA" />
                  <stop offset="100%" stopColor="#C5B3FF" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </ChartSection>

        <ChartSection>
          <ChartTitle>Question Status</ChartTitle>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartSection>

        {tagData.length > 0 && (
          <ChartSection>
            <ChartTitle>Trending Tags</ChartTitle>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={tagData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" allowDecimals={false} />
                <YAxis type="category" dataKey="name" width={120} />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="url(#tagGradient)" />
                <defs>
                  <linearGradient id="tagGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8DC9F2" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </ChartSection>
        )}
      </ChartsGrid>
    </DashboardContainer>
  );
};

export default AnalyticsDashboard;
