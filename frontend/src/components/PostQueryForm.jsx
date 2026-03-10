import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Send, Tag as TagIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { queryAPI } from '../services/api';

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
`;

const Label = styled.label`
  font-weight: 600;
  color: var(--color-dark);
`;

const Input = styled.input`
  padding: var(--spacing-md);
  border: 2px solid var(--color-gray-light);
  border-radius: var(--radius-md);
  font-size: 1rem;
  transition: border-color var(--transition-fast);
  
  &:focus {
    border-color: var(--color-primary);
    outline: none;
  }
`;

const Textarea = styled.textarea`
  padding: var(--spacing-md);
  border: 2px solid var(--color-gray-light);
  border-radius: var(--radius-md);
  font-size: 1rem;
  font-family: var(--font-secondary);
  resize: vertical;
  min-height: 200px;
  transition: border-color var(--transition-fast);
  
  &:focus {
    border-color: var(--color-primary);
    outline: none;
  }
`;

const TagsInput = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  border: 2px solid var(--color-gray-light);
  border-radius: var(--radius-md);
  min-height: 50px;
  
  &:focus-within {
    border-color: var(--color-primary);
  }
`;

const TagChip = styled.span`
  padding: 0.25rem 0.75rem;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  color: white;
  border-radius: var(--radius-full);
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  button {
    background: transparent;
    color: white;
    border: none;
    cursor: pointer;
    font-size: 1rem;
    padding: 0;
    line-height: 1;
  }
`;

const TagInputField = styled.input`
  flex: 1;
  border: none;
  outline: none;
  font-size: 1rem;
  min-width: 120px;
`;

const CheckboxGroup = styled.label`
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  cursor: pointer;
  padding: var(--spacing-md);
  background: var(--color-gray-light);
  border-radius: var(--radius-md);
  transition: background var(--transition-fast);
  
  &:hover {
    background: var(--color-gray);
  }
`;

const Checkbox = styled.input`
  width: 20px;
  height: 20px;
  cursor: pointer;
`;

const CheckboxLabel = styled.span`
  font-weight: 500;
  color: var(--color-dark);
`;

const SubmitButton = styled(motion.button)`
  padding: var(--spacing-md) var(--spacing-xl);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-size: 1rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.div`
  padding: var(--spacing-md);
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid var(--color-danger);
  border-radius: var(--radius-md);
  color: var(--color-danger);
`;

const PostQueryForm = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    isAnonymous: false,
  });
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckboxChange = (e) => {
    setFormData({
      ...formData,
      isAnonymous: e.target.checked,
    });
  };

  const handleTagInputKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag();
    }
  };

  const addTag = () => {
    const trimmedTag = tagInput.trim().toLowerCase();
    if (trimmedTag && !tags.includes(trimmedTag)) {
      setTags([...tags, trimmedTag]);
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const queryData = {
        ...formData,
        tags: tags.length > 0 ? tags : undefined,
      };

      const response = await queryAPI.createQuery(queryData);
      navigate(`/queries/${response.data.id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to post query. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      {error && <ErrorMessage>{error}</ErrorMessage>}

      <InputGroup>
        <Label htmlFor="title">Question Title *</Label>
        <Input
          type="text"
          id="title"
          name="title"
          placeholder="What's your question?"
          value={formData.title}
          onChange={handleChange}
          required
          maxLength={500}
        />
      </InputGroup>

      <InputGroup>
        <Label htmlFor="description">Description *</Label>
        <Textarea
          id="description"
          name="description"
          placeholder="Provide more details about your question..."
          value={formData.description}
          onChange={handleChange}
          required
        />
      </InputGroup>

      <InputGroup>
        <Label>
          <TagIcon size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
          Tags (Press Enter or comma to add)
        </Label>
        <TagsInput>
          {tags.map((tag) => (
            <TagChip key={tag}>
              {tag}
              <button type="button" onClick={() => removeTag(tag)}>
                ×
              </button>
            </TagChip>
          ))}
          <TagInputField
            type="text"
            placeholder="Add tags..."
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagInputKeyDown}
            onBlur={addTag}
          />
        </TagsInput>
      </InputGroup>

      <CheckboxGroup>
        <Checkbox
          type="checkbox"
          id="isAnonymous"
          checked={formData.isAnonymous}
          onChange={handleCheckboxChange}
        />
        <CheckboxLabel>Ask Anonymously</CheckboxLabel>
      </CheckboxGroup>

      <SubmitButton
        type="submit"
        disabled={submitting}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Send size={20} />
        {submitting ? 'Posting...' : 'Post Question'}
      </SubmitButton>
    </Form>
  );
};

export default PostQueryForm;
