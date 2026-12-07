"use client";

import { useCallback, useEffect, useRef, useState } from 'react';
import '@/styles/intro.css';

const INTRO_KEY = 'seenema-intro-seen';
const INTRO_DURATION = 4400;
const REDUCED_DURATION = 2100;
const SKIP_DURATION = 400;

export default function IntroCurtain() {
  const [active, setActive] = useState(true);
  const [skipping, setSkipping] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const skipRef = useRef(null);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {}
    document.documentElement.setAttribute('data-intro-seen', '');
    setActive(false);
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === '1';
    } catch {}

    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (seen) finish();
  }, [finish]);

  useEffect(() => {
    if (!active) return;

    const duration = skipping ? SKIP_DURATION : reducedMotion ? REDUCED_DURATION : INTRO_DURATION;
    const timer = window.setTimeout(finish, duration);
    return () => window.clearTimeout(timer);
  }, [active, skipping, reducedMotion, finish]);

  useEffect(() => {
    if (!active) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setSkipping(true);
      } else if (event.key === 'Tab') {
        event.preventDefault();
        skipRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [active]);

  function handleAnimationEnd(event) {
    if (event.target === event.currentTarget && event.animationName === 'introExit') {
      finish();
    }
  }

  if (!active) return null;

  return (
    <div
      className={`seenema-intro${skipping ? ' is-skipping' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Giới thiệu Seenema"
      onAnimationEnd={handleAnimationEnd}
    >
      <div className="stage-background" aria-hidden="true" />

      <div className="curtain curtain-left" aria-hidden="true" />
      <div className="curtain curtain-right" aria-hidden="true" />
      <div className="curtain-top" aria-hidden="true" />

      <div className="corner-light corner-light-left" aria-hidden="true">
        <span className="light-beam" />
        <span className="lamp">
          <span className="lamp-bulb" />
        </span>
        <span className="lamp-base" />
      </div>

      <div className="corner-light corner-light-right" aria-hidden="true">
        <span className="light-beam" />
        <span className="lamp">
          <span className="lamp-bulb" />
        </span>
        <span className="lamp-base" />
      </div>

      <div className="light-focus" aria-hidden="true" />
      <div className="seenema-title-wrap" aria-hidden="true">
        <p className="seenema-title">SEENEMA</p>
      </div>
      <div className="title-shine" aria-hidden="true" />

      <div className="film-grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      <button
        ref={skipRef}
        type="button"
        className="seenema-intro-skip"
        onClick={() => setSkipping(true)}
      >
        Bỏ qua
      </button>
    </div>
  );
}
