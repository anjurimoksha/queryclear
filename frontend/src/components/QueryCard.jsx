import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { MessageCircle, ThumbsUp, Eye, CheckCircle, Clock } from 'lucide-react';

const Card = styled(motion.div)`
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-xl);
  cursor: pointer;
  transition: all var(--transition-base);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-xl);
  }
`;

const CardHeader = styled.div`
  margin-bottom: var(--spacing-md);
`;

const Title = styled.h3`
  font-size: 1.25rem;
  margin-bottom: var(--spacing-sm);
  color: var(--color-dark);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Description = styled.p`
  color: var(--color-gray);
  font-size: 0.875rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.6;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin: var(--spacing-md) 0;
`;

const Tag = styled.span`
  padding: 0.25rem 0.75rem;
  background: linear-gradient(135deg, rgba(197, 179, 255, 0.1), rgba(141, 201, 242, 0.1));
  color: var(--color-primary);
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--color-gray-light);
`;

const Author = styled.div`
  font-size: 0.875rem;
  color: var(--color-gray);
  
  strong {
    color: var(--color-dark);
  }
`;

const Stats = styled.div`
  display: flex;
  gap: var(--spacing-md);
  font-size: 0.875rem;
  color: var(--color-gray);
`;

const Stat = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.75rem;
  background: ${props => props.$resolved ? 'var(--color-success)' : 'var(--color-warning)'};
  color: white;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
  margin-bottom: var(--spacing-sm);
`;

const QueryCard = ({ query }) => {
  const navigate = useNavigate();

  return (
    <Card
      onClick={() => navigate(`/queries/${query.id}`)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {query.isResolved && (
        <StatusBadge $resolved>
          <CheckCircle size={14} />
          Resolved
        </StatusBadge>
      )}
      
      <CardHeader>
        <Title>{query.title}</Title>
        <Description>{query.description}</Description>
      </CardHeader>

      {query.tags && query.tags.length > 0 && (
        <Tags>
          {query.tags.slice(0, 3).map((tag, index) => (
            <Tag key={index}>{tag}</Tag>
          ))}
          {query.tags.length > 3 && <Tag>+{query.tags.length - 3}</Tag>}
        </Tags>
      )}

      <CardFooter>
        <Author>
          By <strong>{query.authorUsername}</strong>
        </Author>
        <Stats>
          <Stat>
            <Eye size={16} />
            {query.viewCount}
          </Stat>
          <Stat>
            <ThumbsUp size={16} />
            {query.upvotes}
          </Stat>
          <Stat>
            <MessageCircle size={16} />
            {query.answerCount}
          </Stat>
        </Stats>
      </CardFooter>
    </Card>
  );
};

export default QueryCard;
