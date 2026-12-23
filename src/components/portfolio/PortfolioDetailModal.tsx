'use client';

import { useEffect, useId, useRef } from 'react';
import styled from '@emotion/styled';
import Link from 'next/link';
import { theme } from '@/styles/theme';
import { PortfolioDetail } from '@/types/portfolio';
import { RiFullscreenLine, RiCloseLine } from '@remixicon/react';
import PortfolioDetailContent from './PortfolioDetailContent';

const Backdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
  z-index: ${theme.zIndex.modal};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  box-sizing: border-box;

  ${theme.media.tablet} {
    padding: 20px;
  }

  ${theme.media.desktop} {
    padding: 20px;
  }
`;

const ModalContainer = styled.div`
  width: 100%;
  max-width: ${theme.layout.contentMaxWidth};
  height: 95vh;
  background-color: ${theme.colors.background.base};
  border-radius: 16px;
  box-shadow: 0px 4px 24px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
  animation: slideUp 0.3s ease-out;

  ${theme.media.tablet} {
    height: 90vh;
    border-radius: 24px;
  }

  ${theme.media.desktop} {
    height: 90vh;
    border-radius: 24px;
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const ModalHeader = styled.div`
  padding: 16px 24px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  background-color: ${theme.colors.background.base};
  z-index: 10;
`;

const controlButtonStyles = `
  background: none;
  border: none;
  border-radius: 8px;
  padding: 8px;
  cursor: pointer;
  color: ${theme.colors.text.disabled};
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;

  &:hover {
    background-color: ${theme.colors.background.layer1};
    color: ${theme.colors.text.body};
  }
`;

const ControlButton = styled.button`
  ${controlButtonStyles}
`;

const ControlLink = styled(Link)`
  ${controlButtonStyles}
`;

const ScrollArea = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 0 16px 32px 16px;

  ${theme.media.tablet} {
    padding: 0 32px 40px 32px;
  }

  ${theme.media.desktop} {
    padding: 0 40px 40px 40px;
  }

  &::-webkit-scrollbar {
    width: 8px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: ${theme.colors.background.layer1};
    border-radius: 4px;
  }
`;

const VisuallyHiddenTitle = styled.h2`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

interface PortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: PortfolioDetail | null;
}

function PortfolioDetailModal({ isOpen, onClose, post }: PortfolioModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!isOpen || !post) return;

    previousActiveElementRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';

    const modalElement = modalRef.current;
    const getFocusableElements = () =>
      modalElement
        ? Array.from(
            modalElement.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          )
        : [];

    const focusableElements = getFocusableElements();
    (focusableElements[0] ?? modalElement)?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const elements = getFocusableElements();
      if (elements.length === 0) {
        event.preventDefault();
        modalElement?.focus();
        return;
      }

      const firstElement = elements[0];
      const lastElement = elements[elements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && (activeElement === firstElement || activeElement === modalElement)) {
        event.preventDefault();
        lastElement.focus();
      }

      if (!event.shiftKey && activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
      previousActiveElementRef.current?.focus();
    };
  }, [isOpen, onClose, post]);

  if (!isOpen || !post) return null;

  return (
    <Backdrop onClick={onClose}>
      <ModalContainer ref={modalRef} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <VisuallyHiddenTitle id={titleId}>{post.title}</VisuallyHiddenTitle>
        <ModalHeader>
          <ControlLink href={`/portfolio/${post.id}`} title="전체 페이지로 보기" aria-label="전체 페이지로 보기">
            <RiFullscreenLine size={24} />
          </ControlLink>
          <ControlButton type="button" onClick={onClose} title="닫기" aria-label="닫기">
            <RiCloseLine size={24} />
          </ControlButton>
        </ModalHeader>

        <ScrollArea>
          <PortfolioDetailContent post={post} />
        </ScrollArea>
      </ModalContainer>
    </Backdrop>
  );
}

export default PortfolioDetailModal;
