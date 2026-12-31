'use client';

import styled from '@emotion/styled';
import { CAREERS } from '@/constants/info';
import { theme } from '@/styles/theme';

/** 형광펜. 칠한 정도를 --mark로 바꾼다. */
export const Mark = styled.span`
  background: linear-gradient(${theme.colors.butter}, ${theme.colors.butter}) 0 72% / var(--mark, 100%) 38% no-repeat;
`;

const Name = styled.h2`
  margin: 0;
  ${theme.handwriting}
  font-size: clamp(42px, 4.2vw, 56px);
  line-height: 1.1;
`;

const Role = styled.p`
  margin: 4px 0 0;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.6;
`;

const OneLine = styled.p`
  margin: 4px 0 0;
  font-size: 15px;
  line-height: 1.7;
  color: ${theme.colors.moss};

  span {
    color: ${theme.colors.ink};
  }
`;

const CareerList = styled.ul`
  container-type: inline-size;
  align-self: start;
  margin: 6px 0 0;
  padding: 14px 24px;
  list-style: none;
  background-color: #e6e8cf;
  border-radius: 16px;

  li {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr) 126px;
    gap: 0 16px;
    font-size: 15px;
    line-height: 34px;
    white-space: nowrap;
  }

  span {
    color: #4f5836;
  }

  span:last-child {
    text-align: right;
  }

  @container (max-width: 425px) {
    li {
      grid-template-columns: minmax(0, 1fr) auto;
    }

    span:not(:last-child) {
      display: none;
    }
  }
`;

export function Introduction() {
  return (
    <div>
      <Name>정지원</Name>
      <Role>Software Engineer</Role>
      <OneLine>
        고객이 하는 말과 사용자가 <Mark data-mark="">말하지 않는 불편</Mark>까지 읽습니다.
      </OneLine>
    </div>
  );
}

export function Careers({ className }: { className?: string }) {
  return (
    <CareerList className={className}>
      {CAREERS.map(({ company, role, period }) => (
        <li key={company}>
          <b>{company}</b>
          <span>{role}</span>
          <span>{period}</span>
        </li>
      ))}
    </CareerList>
  );
}
