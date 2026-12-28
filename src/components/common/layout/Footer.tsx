'use client';

import styled from '@emotion/styled';
import { FOOTER_LINKS } from '@/constants/footer';
import { theme } from '@/styles/theme';

const StyledFooter = styled.footer`
  width: 100%;
  padding: 26px ${theme.layout.gutter.mobile} 48px;
  box-sizing: border-box;
  color: ${theme.colors.ink};
  font-size: 14px;
  line-height: 44px;

  ${theme.media.tablet} {
    padding: 26px ${theme.layout.gutter.tablet} 64px;
  }

  ${theme.media.desktop} {
    padding: 26px ${theme.layout.gutter.desktop} 64px;
  }
`;

const FooterContainer = styled.div`
  width: 100%;
  max-width: ${theme.layout.containerMaxWidth};
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 26px;
`;

const LinkGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0 26px;
`;

const Copyright = styled.small`
  font-size: inherit;
  color: ${theme.colors.moss};
`;

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <StyledFooter>
      <FooterContainer>
        <LinkGroup>
          {FOOTER_LINKS.map(({ title, href }) => (
            <a key={title} href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
              {title}
            </a>
          ))}
        </LinkGroup>
        <Copyright>©{currentYear} zziglet</Copyright>
      </FooterContainer>
    </StyledFooter>
  );
}

export { Footer };
