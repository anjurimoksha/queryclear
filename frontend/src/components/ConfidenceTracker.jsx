import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

const TrackerCard = styled(motion.div)`
  background: white;
  padding: var(--spacing-xl);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-md);
`;

const IconWrapper = styled.div`
  width: 60px;
  height: 60px;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const ProgressRing = styled.div`
  position: relative;
  width: 120px;
  height: 120px;
`;

const ProgressCircle = styled.svg`
  transform: rotate(-90deg);
`;

const ProgressBackground = styled.circle`
  fill: none;
  stroke: var(--color-gray-light);
  stroke-width: 8;
`;

const ProgressBar = styled(motion.circle)`
  fill: none;
  stroke: url(#gradient);
  stroke-width: 8;
  stroke-linecap: round;
`;

const ProgressText = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
`;

const Score = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-dark);
`;

const MaxScore = styled.div`
  font-size: 0.875rem;
  color: var(--color-gray);
`;

const Label = styled.p`
  font-weight: 600;
  color: var(--color-dark);
  text-align: center;
`;

const ConfidenceTracker = ({ score = 0 }) => {
  const maxScore = 1000;
  const percentage = Math.min((score / maxScore) * 100, 100);
  const circumference = 2 * Math.PI * 54; // radius = 54
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <TrackerCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
    >
      <IconWrapper>
        <TrendingUp size={28} />
      </IconWrapper>

      <ProgressRing>
        <ProgressCircle width="120" height="120">
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--color-primary)" />
              <stop offset="100%" stopColor="var(--color-secondary)" />
            </linearGradient>
          </defs>
          <ProgressBackground cx="60" cy="60" r="54" />
          <ProgressBar
            cx="60"
            cy="60"
            r="54"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </ProgressCircle>
        <ProgressText>
          <Score>{score}</Score>
          <MaxScore>/ {maxScore}</MaxScore>
        </ProgressText>
      </ProgressRing>

      <Label>Confidence Score</Label>
    </TrackerCard>
  );
};

export default ConfidenceTracker;
