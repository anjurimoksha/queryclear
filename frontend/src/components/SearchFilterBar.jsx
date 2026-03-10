import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Search, Filter, X } from 'lucide-react';

const SearchContainer = styled.div`
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-xl);
`;

const SearchForm = styled.form`
  display: flex;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const SearchInputWrapper = styled.div`
  flex: 1;
  position: relative;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: var(--spacing-md) var(--spacing-md) var(--spacing-md) 2.75rem;
  border: 2px solid var(--color-gray-light);
  border-radius: var(--radius-md);
  font-size: 1rem;
  transition: border-color var(--transition-fast);
  
  &:focus {
    border-color: var(--color-primary);
    outline: none;
  }
`;

const SearchIcon = styled.div`
  position: absolute;
  left: var(--spacing-md);
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-gray);
`;

const FilterButton = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md) var(--spacing-xl);
  background: ${props => props.$active ? 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' : 'transparent'};
  color: ${props => props.$active ? 'white' : 'var(--color-dark)'};
  border: 2px solid ${props => props.$active ? 'transparent' : 'var(--color-gray-light)'};
  border-radius: var(--radius-md);
  font-weight: 600;
  
  &:hover {
    border-color: var(--color-primary);
    color: ${props => props.$active ? 'white' : 'var(--color-primary)'};
  }
`;

const SearchButton = styled(motion.button)`
  padding: var(--spacing-md) var(--spacing-xl);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-weight: 600;
  white-space: nowrap;
`;

const FilterOptions = styled(motion.div)`
  display: flex;
  gap: var(--spacing-md);
  flex-wrap: wrap;
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--color-gray-light);
`;

const FilterChip = styled(motion.button)`
  padding: var(--spacing-sm) var(--spacing-md);
  background: ${props => props.$active ? 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' : 'var(--color-gray-light)'};
  color: ${props => props.$active ? 'white' : 'var(--color-dark)'};
  border: none;
  border-radius: var(--radius-full);
  font-weight: 600;
  font-size: 0.875rem;
  
  &:hover {
    opacity: 0.8;
  }
`;

const ResetButton = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  background: transparent;
  color: var(--color-danger);
  border: 2px solid var(--color-danger);
  border-radius: var(--radius-md);
  font-weight: 600;
  font-size: 0.875rem;
  margin-left: auto;
`;

const SearchFilterBar = ({ onSearch, onReset }) => {
  const [keyword, setKeyword] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [isResolved, setIsResolved] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ keyword: keyword || undefined, isResolved });
  };

  const handleReset = () => {
    setKeyword('');
    setIsResolved(null);
    onReset();
  };

  const handleFilterChange = (value) => {
    setIsResolved(value);
  };

  return (
    <SearchContainer>
      <SearchForm onSubmit={handleSubmit}>
        <SearchInputWrapper>
          <SearchIcon>
            <Search size={20} />
          </SearchIcon>
          <SearchInput
            type="text"
            placeholder="Search questions..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </SearchInputWrapper>
        
        <FilterButton
          type="button"
          $active={showFilters}
          onClick={() => setShowFilters(!showFilters)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Filter size={18} />
          Filters
        </FilterButton>
        
        <SearchButton
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Search
        </SearchButton>
      </SearchForm>

      {showFilters && (
        <FilterOptions
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <FilterChip
            $active={isResolved === null}
            onClick={() => handleFilterChange(null)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            All Questions
          </FilterChip>
          <FilterChip
            $active={isResolved === false}
            onClick={() => handleFilterChange(false)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Unresolved
          </FilterChip>
          <FilterChip
            $active={isResolved === true}
            onClick={() => handleFilterChange(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Resolved
          </FilterChip>
          <ResetButton
            onClick={handleReset}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <X size={16} />
            Reset
          </ResetButton>
        </FilterOptions>
      )}
    </SearchContainer>
  );
};

export default SearchFilterBar;

