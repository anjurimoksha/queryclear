import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { ArrowLeft, ThumbsUp, MessageCircle, CheckCircle, Clock, Eye } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { queryAPI, answerAPI, realtimeAPI } from '../services/api';

const PageContainer = styled.div`
  min-height: 100vh;
`;

const Content = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: var(--spacing-2xl) var(--spacing-xl);
`;

const BackButton = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-lg);
  background: white;
  color: var(--color-dark);
  border: 2px solid var(--color-gray-light);
  border-radius: var(--radius-md);
  font-weight: 600;
  margin-bottom: var(--spacing-xl);
  
  &:hover {
    border-color: var(--color-primary);
    color: var(--color-primary);
  }
`;

const QueryCard = styled(motion.div)`
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  padding: var(--spacing-2xl);
  margin-bottom: var(--spacing-xl);
`;

const QueryHeader = styled.div`
  margin-bottom: var(--spacing-lg);
`;

const QueryTitle = styled.h1`
  font-size: 2rem;
  margin-bottom: var(--spacing-md);
  color: var(--color-dark);
`;

const QueryMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-lg);
  color: var(--color-gray);
  font-size: 0.875rem;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
`;

const QueryDescription = styled.p`
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--color-dark);
  margin-bottom: var(--spacing-lg);
  white-space: pre-wrap;
`;

const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
`;

const Tag = styled.span`
  padding: var(--spacing-sm) var(--spacing-md);
  background: linear-gradient(135deg, rgba(197, 179, 255, 0.1), rgba(141, 201, 242, 0.1));
  color: var(--color-primary);
  border-radius: var(--radius-full);
  font-size: 0.875rem;
  font-weight: 600;
`;

const QueryActions = styled.div`
  display: flex;
  gap: var(--spacing-md);
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--color-gray-light);
`;

const ActionButton = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-lg);
  background: ${props => props.$primary ? 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' : 'transparent'};
  color: ${props => props.$primary ? 'white' : 'var(--color-gray)'};
  border: ${props => props.$primary ? 'none' : '2px solid var(--color-gray-light)'};
  border-radius: var(--radius-md);
  font-weight: 600;
  
  &:hover {
    background: ${props => props.$primary ? 'var(--color-accent)' : 'var(--color-gray-light)'};
    color: ${props => props.$primary ? 'white' : 'var(--color-dark)'};
  }
`;

const AnswersSection = styled.div`
  margin-bottom: var(--spacing-xl);
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  margin-bottom: var(--spacing-lg);
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
`;

const AnswerCard = styled(motion.div)`
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-xl);
  margin-bottom: var(--spacing-md);
`;

const AnswerHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-md);
`;

const AuthorInfo = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
`;

const AuthorName = styled.span`
  font-weight: 600;
  color: var(--color-dark);
`;

const AnswerContent = styled.p`
  font-size: 1rem;
  line-height: 1.7;
  color: var(--color-dark);
  margin-bottom: var(--spacing-md);
  white-space: pre-wrap;
`;

const AnswerActions = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--color-gray-light);
`;

const UpvoteButton = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  background: transparent;
  color: var(--color-gray);
  border: 2px solid var(--color-gray-light);
  border-radius: var(--radius-md);
  font-weight: 600;
  
  &:hover {
    border-color: var(--color-primary);
    color: var(--color-primary);
  }
`;

const AnswerForm = styled.form`
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-xl);
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: var(--spacing-md);
  border: 2px solid var(--color-gray-light);
  border-radius: var(--radius-md);
  font-size: 1rem;
  font-family: var(--font-secondary);
  resize: vertical;
  min-height: 150px;
  margin-bottom: var(--spacing-md);
  
  &:focus {
    border-color: var(--color-primary);
    outline: none;
  }
`;

const SubmitButton = styled(motion.button)`
  padding: var(--spacing-md) var(--spacing-xl);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-weight: 600;
  font-size: 1rem;
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: var(--spacing-3xl);
  color: var(--color-gray);
`;

const QueryDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [query, setQuery] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [answerContent, setAnswerContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [answerError, setAnswerError] = useState(null);
  const answerStreamRef = useRef(null);
  const queryStreamRef = useRef(null);

  const queryId = Number(id);

  const sortAnswers = (list) =>
    [...list].sort((a, b) => {
      const upvoteDiff = (b.upvotes ?? 0) - (a.upvotes ?? 0);
      if (upvoteDiff !== 0) {
        return upvoteDiff;
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  useEffect(() => {
    fetchQueryDetails();

    const queryStream = realtimeAPI.subscribeToQueryStream();
    queryStreamRef.current = queryStream;

    const handleQueryEvent = (event) => {
      if (Number.isNaN(queryId)) {
        return;
      }
      try {
        const data = JSON.parse(event.data);
        if (data?.id === queryId) {
          setQuery((prev) => (prev ? { ...prev, ...data } : data));
        }
      } catch (error) {
        console.error('Failed to parse query stream payload', error);
      }
    };

    queryStream.addEventListener('query-created', handleQueryEvent);
    queryStream.addEventListener('query-updated', handleQueryEvent);
    queryStream.onerror = (error) => {
      console.debug('Query stream connection closed', error);
      queryStream.close();
      queryStreamRef.current = null;
    };

    const answerStream = realtimeAPI.subscribeToAnswerStream(id);
    answerStreamRef.current = answerStream;

    const handleAnswerEvent = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (!data || data.queryId !== queryId) {
          return;
        }
        setAnswers((prevAnswers) => {
          const withoutCurrent = prevAnswers.filter((answer) => answer.id !== data.id);
          return sortAnswers([...withoutCurrent, data]);
        });
      } catch (error) {
        console.error('Failed to parse answer stream payload', error);
      }
    };

    answerStream.addEventListener('answer-created', handleAnswerEvent);
    answerStream.onerror = (error) => {
      console.debug('Answer stream connection closed', error);
      answerStream.close();
      answerStreamRef.current = null;
    };

    return () => {
      queryStream.removeEventListener('query-created', handleQueryEvent);
      queryStream.removeEventListener('query-updated', handleQueryEvent);
      queryStream.close();
      queryStreamRef.current = null;

      answerStream.removeEventListener('answer-created', handleAnswerEvent);
      answerStream.close();
      answerStreamRef.current = null;
    };
  }, [id]);

  const fetchQueryDetails = async () => {
    try {
      const queryResponse = await queryAPI.getQueryById(id);
      setQuery(queryResponse.data);

      const answersResponse = await answerAPI.getAnswersByQuery(id);
      setAnswers(sortAnswers(answersResponse.data || []));
    } catch (error) {
      console.error('Failed to fetch query details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpvoteQuery = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      const response = await queryAPI.upvoteQuery(id);
      setQuery(response.data);
    } catch (error) {
      console.error('Failed to upvote query:', error);
    }
  };

  const handleResolveQuery = async () => {
    try {
      const response = await queryAPI.markAsResolved(id);
      setQuery(response.data);
    } catch (error) {
      console.error('Failed to resolve query:', error);
    }
  };

  const handleSubmitAnswer = async (e) => {
    e.preventDefault();
    if (!answerContent.trim()) return;

    setSubmitting(true);
    setAnswerError(null);
    try {
      const response = await answerAPI.createAnswer(id, answerContent);
      const newAnswer = response.data;
      if (newAnswer) {
        setAnswers((prevAnswers) => {
          const withoutDuplicate = prevAnswers.filter((answer) => answer.id !== newAnswer.id);
          return sortAnswers([...withoutDuplicate, newAnswer]);
        });
      }
      setAnswerContent('');
    } catch (error) {
      console.error('Failed to submit answer:', error);
      const message = error.response?.data?.error || 'We could not submit your answer. Please try again.';
      setAnswerError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpvoteAnswer = async (answerId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      const response = await answerAPI.upvoteAnswer(id, answerId);
      const updatedAnswer = response.data;
      if (updatedAnswer) {
        setAnswers((prevAnswers) => {
          const nextAnswers = prevAnswers.map((answer) =>
            answer.id === updatedAnswer.id ? { ...answer, ...updatedAnswer } : answer
          );
          return sortAnswers(nextAnswers);
        });
      }
    } catch (error) {
      console.error('Failed to upvote answer:', error);
    }
  };

  if (loading) {
    return (
      <PageContainer>
        <Navbar />
        <Content>
          <div>Loading...</div>
        </Content>
      </PageContainer>
    );
  }

  if (!query) {
    return (
      <PageContainer>
        <Navbar />
        <Content>
          <EmptyState>Query not found</EmptyState>
        </Content>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Navbar />
      <Content>
        <BackButton
          onClick={() => navigate(-1)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <ArrowLeft size={20} />
          Back
        </BackButton>

        <QueryCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <QueryHeader>
            <QueryTitle>{query.title}</QueryTitle>
            <QueryMeta>
              <MetaItem>
                <strong>By:</strong> {query.authorUsername}
              </MetaItem>
              <MetaItem>
                <Eye size={16} />
                {query.viewCount} views
              </MetaItem>
              <MetaItem>
                <MessageCircle size={16} />
                {answers.length} answers
              </MetaItem>
              <MetaItem>
                <Clock size={16} />
                {new Date(query.createdAt).toLocaleDateString()}
              </MetaItem>
              {query.isResolved && (
                <MetaItem style={{ color: 'var(--color-success)' }}>
                  <CheckCircle size={16} />
                  Resolved
                </MetaItem>
              )}
            </QueryMeta>
          </QueryHeader>

          <QueryDescription>{query.description}</QueryDescription>

          {query.tags && query.tags.length > 0 && (
            <TagsContainer>
              {query.tags.map((tag, index) => (
                <Tag key={index}>{tag}</Tag>
              ))}
            </TagsContainer>
          )}

          <QueryActions>
            <ActionButton
              onClick={handleUpvoteQuery}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ThumbsUp size={18} />
              Upvote ({query.upvotes})
            </ActionButton>

            {isAuthenticated && user?.username === query.authorUsername && !query.isResolved && (
              <ActionButton
                $primary
                onClick={handleResolveQuery}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <CheckCircle size={18} />
                Mark as Resolved
              </ActionButton>
            )}
          </QueryActions>
        </QueryCard>

        <AnswersSection>
          <SectionTitle>
            <MessageCircle size={24} />
            {answers.length} Answer{answers.length !== 1 ? 's' : ''}
          </SectionTitle>

          {answers.length > 0 ? (
            answers.map((answer) => (
              <AnswerCard
                key={answer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <AnswerHeader>
                  <AuthorInfo>
                    <Avatar>{answer.author.username[0].toUpperCase()}</Avatar>
                    <div>
                      <AuthorName>{answer.author.username}</AuthorName>
                      <div style={{ fontSize: '0.875rem', color: 'var(--color-gray)' }}>
                        {new Date(answer.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </AuthorInfo>
                </AnswerHeader>

                <AnswerContent>{answer.content}</AnswerContent>

                <AnswerActions>
                  <UpvoteButton
                    onClick={() => handleUpvoteAnswer(answer.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ThumbsUp size={16} />
                    {answer.upvotes}
                  </UpvoteButton>
                  {answer.isAccepted && (
                    <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>
                      ✓ Accepted Answer
                    </span>
                  )}
                </AnswerActions>
              </AnswerCard>
            ))
          ) : (
            <EmptyState>No answers yet. Be the first to answer!</EmptyState>
          )}
        </AnswersSection>

        {isAuthenticated && (
          <AnswerForm onSubmit={handleSubmitAnswer}>
            <SectionTitle>Your Answer</SectionTitle>
            {answerError && (
              <div style={{ color: 'var(--color-danger)', marginBottom: '1rem', fontWeight: 600 }}>
                {answerError}
              </div>
            )}
            <Textarea
              placeholder="Write your answer here..."
              value={answerContent}
              onChange={(e) => setAnswerContent(e.target.value)}
              required
            />
            <SubmitButton
              type="submit"
              disabled={submitting || !answerContent.trim()}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {submitting ? 'Submitting...' : 'Submit Answer'}
            </SubmitButton>
          </AnswerForm>
        )}
      </Content>
    </PageContainer>
  );
};

export default QueryDetailsPage;
