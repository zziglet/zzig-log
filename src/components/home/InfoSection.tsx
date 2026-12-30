'use client';

import styled from '@emotion/styled';
import PageFrame from '@/components/common/layout/PageFrame';
import { INFO_GROUPS } from '@/constants/info';
import { theme } from '@/styles/theme';

const Section = styled.section`
  position: relative;
  padding: 130px 0 70px;
  background-color: ${theme.colors.paper};

  ${theme.media.phone} {
    padding-top: 64px;
  }
`;

const Groups = styled(PageFrame)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 44px clamp(28px, 3.4vw, 56px);
`;

const Heading = styled.h2`
  display: inline;
  margin: 0;
  ${theme.handwriting}
  font-size: 29px;
  line-height: 1.3;
  background: linear-gradient(${theme.colors.butter}, ${theme.colors.butter}) 0 80% / 100% 36% no-repeat;
`;

const Items = styled.dl`
  margin: 16px 0 0;

  dt {
    font-size: 13px;
    line-height: 1.6;
    color: ${theme.colors.moss};
  }

  dd {
    margin: 0;
    font-size: 15px;
    line-height: 1.65;
  }

  dd:not(:has(+ dd)) {
    margin-bottom: 12px;
  }
`;

function InfoSection() {
  return (
    <Section id="info" aria-label="이력">
      <Groups>
        {INFO_GROUPS.map(({ title, items }) => (
          <div key={title}>
            <Heading>{title}</Heading>
            <Items>
              {items.map(({ label, lines }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  {lines.map((line) => (
                    <dd key={line}>{line}</dd>
                  ))}
                </div>
              ))}
            </Items>
          </div>
        ))}
      </Groups>
    </Section>
  );
}

export default InfoSection;
