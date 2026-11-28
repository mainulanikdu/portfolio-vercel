import React, { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

interface BaseProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  maxShift?: number;
  innerFactor?: number;
}

type MagneticAnchorProps = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
  };

type MagneticButtonElementProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

export type MagneticButtonProps = MagneticAnchorProps | MagneticButtonElementProps;

export const MagneticButton: React.FC<MagneticButtonProps> = (props) => {
  const {
    children,
    className = '',
    strength = 0.22,
    maxShift = 10,
    innerFactor = 0.35,
    as = 'button',
    ...rest
  } = props;

  const outerRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);

  useGSAP(
    (_context, contextSafe) => {
      const el = outerRef.current;
      const inner = innerRef.current;
      if (!el || !contextSafe) return;

      const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!hasFinePointer || prefersReducedMotion) return;

      const xTo = gsap.quickTo(el, 'x', { duration: 0.42, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.42, ease: 'power3.out' });
      const innerXTo = inner
        ? gsap.quickTo(inner, 'x', { duration: 0.42, ease: 'power3.out' })
        : null;
      const innerYTo = inner
        ? gsap.quickTo(inner, 'y', { duration: 0.42, ease: 'power3.out' })
        : null;

      const onPointerMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        const clampedX = Math.max(-maxShift, Math.min(maxShift, relX * strength));
        const clampedY = Math.max(-maxShift, Math.min(maxShift, relY * strength));
        xTo(clampedX);
        yTo(clampedY);
        if (innerXTo && innerYTo) {
          innerXTo(clampedX * innerFactor);
          innerYTo(clampedY * innerFactor);
        }
      };

      const onPointerLeave = contextSafe(() => {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.65,
          ease: 'elastic.out(1, 0.45)',
          overwrite: 'auto',
        });
        if (inner) {
          gsap.to(inner, {
            x: 0,
            y: 0,
            duration: 0.65,
            ease: 'elastic.out(1, 0.45)',
            overwrite: 'auto',
          });
        }
      });

      el.addEventListener('pointermove', onPointerMove);
      el.addEventListener('pointerleave', onPointerLeave);

      return () => {
        el.removeEventListener('pointermove', onPointerMove);
        el.removeEventListener('pointerleave', onPointerLeave);
      };
    },
    { scope: outerRef, dependencies: [strength, maxShift, innerFactor] }
  );

  if (as === 'a') {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        ref={(node) => {
          outerRef.current = node;
        }}
        className={`magnetic-target ${className}`}
        {...anchorProps}
      >
        <span ref={innerRef} className="magnetic-inner">
          {children}
        </span>
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={(node) => {
        outerRef.current = node;
      }}
      className={`magnetic-target ${className}`}
      {...buttonProps}
    >
      <span ref={innerRef} className="magnetic-inner">
        {children}
      </span>
    </button>
  );
};
