'use client';

import styled from '@emotion/styled';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { theme } from '@/styles/theme';
import { NAV_LINKS } from '@/constants/nav';

const Header = styled.header`
  width: 100%;
  height: ${theme.layout.navBarHeight.mobile};
  position: sticky;
  top: 0;
  z-index: ${theme.zIndex.navBar};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 ${theme.layout.gutter.mobile};
  box-sizing: border-box;
  background-color: ${theme.colors.background.base};
  transition: background-color 0.25s;

  body:has([data-hero='visible']) & {
    background-color: ${theme.colors.sky};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }

  ${theme.media.tablet} {
    height: ${theme.layout.navBarHeight.tablet};
    padding: 0 ${theme.layout.gutter.tablet};
  }

  ${theme.media.desktop} {
    height: ${theme.layout.navBarHeight.desktop};
    padding: 0 ${theme.layout.gutter.desktop};
  }
`;

const NavContainer = styled.div`
  width: 100%;
  max-width: ${theme.layout.containerMaxWidth};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const LogoLink = styled(Link)`
  font-size: 18px;
  font-weight: 700;
  line-height: 44px;
  color: ${theme.colors.ink};
`;

const Menu = styled.nav`
  display: flex;
  gap: clamp(14px, 2.4vw, 32px);
`;

const MenuLink = styled(Link)`
  font-size: 14px;
  line-height: 44px;
  color: ${theme.colors.ink};

  &[aria-current='page'] {
    font-weight: 700;
  }
`;

function NavBar() {
  const pathname = usePathname();

  const checkIsActive = (href: string): boolean => (href === '/' ? pathname === href : pathname === href || pathname.startsWith(`${href}/`));

  // 홈에서 Info를 누르면 같은 화면 아래의 이력으로 내려간다.
  return (
    <Header>
      <NavContainer>
        <LogoLink href="/">zzig.log</LogoLink>
        <Menu aria-label="주 메뉴">
          {NAV_LINKS.map((link) => (
            <MenuLink
              key={link.href}
              href={link.href === '/' && pathname === '/' ? '/#info' : link.href}
              aria-current={checkIsActive(link.href) ? 'page' : undefined}
            >
              {link.title}
            </MenuLink>
          ))}
        </Menu>
      </NavContainer>
    </Header>
  );
}

export { NavBar };
