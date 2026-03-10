import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import QueryCard from '../components/QueryCard';
import SearchFilterBar from '../components/SearchFilterBar';
import { queryAPI, realtimeAPI } from '../services/api';

const PageContainer = styled.div`
  min-height: 100vh;
`;

const Content = styled.div`
  max-width: 1400px;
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

const QueriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: var(--spacing-lg);
  margin-top: var(--spacing-2xl);
`;

const EmptyState = styled.div`
  text-align: center;
  padding: var(--spacing-3xl);
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  grid-column: 1 / -1;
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

const LoadingState = styled(EmptyState)`
  grid-column: 1 / -1;
`;

const ExploreQueriesPage = () => {
  const [queries, setQueries] = useState([]);
  const [filteredQueries, setFilteredQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useState(null);
  const queryStreamRef = useRef(null);
  const searchParamsRef = useRef(null);

  useEffect(() => {
    fetchQueries();

    const stream = realtimeAPI.subscribeToQueryStream();
    queryStreamRef.current = stream;

    const handleQueryCreated = (event) => {
      try {
        const data = JSON.parse(event.data);
        updateQueriesState(data);
      } catch (error) {
        console.error('Failed to parse query-created event', error);
      }
    };

    const handleQueryUpdated = (event) => {
      try {
        const data = JSON.parse(event.data);
        updateQueriesState(data);
      } catch (error) {
        console.error('Failed to parse query-updated event', error);
      }
    };

    stream.addEventListener('query-created', handleQueryCreated);
    stream.addEventListener('query-updated', handleQueryUpdated);
    stream.onerror = (error) => {
      console.debug('Query stream disconnected', error);
      stream.close();
      queryStreamRef.current = null;
    };

    return () => {
      stream.removeEventListener('query-created', handleQueryCreated);
      stream.removeEventListener('query-updated', handleQueryUpdated);
      stream.close();
      queryStreamRef.current = null;
    };
  }, []);

  const fetchQueries = async () => {
    try {
      const response = await queryAPI.getAllQueries();
      setQueries(response.data);
      setFilteredQueries(response.data);
    } catch (error) {
      console.error('Failed to fetch queries:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQueriesState = (updatedQuery) => {
    setQueries((prevQueries) => {
      if (!updatedQuery || !updatedQuery.id) {
        return prevQueries;
      }

      const queryExists = prevQueries.some((query) => query.id === updatedQuery.id);
      let nextQueries;

      if (queryExists) {
        nextQueries = prevQueries.map((query) =>
          query.id === updatedQuery.id ? { ...query, ...updatedQuery } : query
        );
      } else {
        nextQueries = [updatedQuery, ...prevQueries];
      }

      const activeParams = searchParamsRef.current;
      if (!activeParams || (!activeParams.keyword && activeParams.isResolved === null)) {
        setFilteredQueries(nextQueries);
      }

      return nextQueries;
    });
  };

  const handleSearch = async (searchParams) => {
    try {
      setLoading(true);
      const normalizedParams = {
        keyword: searchParams.keyword || null,
        isResolved:
          searchParams.isResolved === true || searchParams.isResolved === false
            ? searchParams.isResolved
            : null,
      };

      if (!normalizedParams.keyword && normalizedParams.isResolved === null) {
        setSearchParams(null);
        searchParamsRef.current = null;
        setFilteredQueries(queries);
      } else {
        setSearchParams(normalizedParams);
        searchParamsRef.current = normalizedParams;
        const response = await queryAPI.searchQueries({
          keyword: normalizedParams.keyword || undefined,
          isResolved: normalizedParams.isResolved,
        });
        setFilteredQueries(response.data);
      }
    } catch (error) {
      console.error('Search failed:', error);
      setFilteredQueries([]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSearchParams(null);
    searchParamsRef.current = null;
    setFilteredQueries(queries);
  };

  useEffect(() => {
    if (!searchParams) {
      setFilteredQueries(queries);
      return;
    }

    const refreshFilteredQueries = async () => {
      try {
        const response = await queryAPI.searchQueries({
          keyword: searchParams.keyword || undefined,
          isResolved: searchParams.isResolved,
        });
        setFilteredQueries(response.data);
      } catch (error) {
        console.error('Failed to refresh filtered queries', error);
      }
    };

    refreshFilteredQueries();
  }, [queries, searchParams]);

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
            Explore <span>Questions</span>
          </Title>
          <Subtitle
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Find questions, share knowledge, and learn together
          </Subtitle>
        </Header>

        <SearchFilterBar onSearch={handleSearch} onReset={handleReset} />

        <QueriesGrid>
          {loading ? (
            <LoadingState>
              <EmptyText>Loading questions...</EmptyText>
            </LoadingState>
          ) : filteredQueries.length > 0 ? (
            filteredQueries.map((query, index) => (
              <QueryCard
                key={query.id}
                query={query}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              />
            ))
          ) : (
            <EmptyState>
              <EmptyIcon>🔍</EmptyIcon>
              <EmptyText>No questions found. Try adjusting your search.</EmptyText>
            </EmptyState>
          )}
        </QueriesGrid>
      </Content>
    </PageContainer>
  );
};

export default ExploreQueriesPage;
