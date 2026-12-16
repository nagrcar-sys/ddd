// Hooks for web-base
import { useState, useEffect, useCallback } from 'react';

/**
 * Hook to detect media query matches
 * @param {string} query - CSS media query string (e.g. '(min-width: 768px)')
 * @returns {boolean} - Whether the media query matches
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
}

/**
 * Hook for responsive breakpoints
 * @returns {Object} - Object with breakpoint booleans
 */
export function useBreakpoints() {
  const sm = useMediaQuery('(min-width: 640px)');
  const md = useMediaQuery('(min-width: 768px)');
  const lg = useMediaQuery('(min-width: 1024px)');
  const xl = useMediaQuery('(min-width: 1280px)');
  const xxl = useMediaQuery('(min-width: 1536px)');

  return { sm, md, lg, xl, xxl };
}

/**
 * Hook to detect if user prefers reduced motion
 * @returns {boolean}
 */
export function useReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(media.matches);
    const listener = () => setPrefersReduced(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  return prefersReduced;
}

/**
 * Hook to detect dark mode preference
 * @returns {boolean}
 */
export function useDarkMode() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDark(media.matches);
    const listener = () => setIsDark(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  return isDark;
}

/**
 * Hook for smooth scroll to element
 * @returns {Function} - Function to scroll to element by id
 */
export function useScrollTo() {
  return useCallback((id, offset = 0) => {
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);
}

/**
 * Hook for intersection observer (scroll animations)
 * @param {Object} options - IntersectionObserver options
 * @returns {[Function, boolean]} - [ref callback, isIntersecting]
 */
export function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [element, setElement] = useState(null);

  useEffect(() => {
    if (!element) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold: 0.1, rootMargin: '0px', ...options }
    );
    
    observer.observe(element);
    return () => observer.disconnect();
  }, [element, options]);

  return [setElement, isIntersecting];
}

/**
 * Hook for keyboard navigation
 * @param {Function} onEscape - Callback when Escape is pressed
 * @param {Function} onEnter - Callback when Enter is pressed
 */
export function useKeyboardNavigation(onEscape, onEnter) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape' && onEscape) onEscape();
      if (e.key === 'Enter' && onEnter) onEnter();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onEscape, onEnter]);
}

/**
 * Hook to manage localStorage state
 * @param {string} key - localStorage key
 * @param {any} initialValue - Initial value
 * @returns [value, setValue]
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
}

/**
 * Hook for debounced value
 * @param {any} value - Value to debounce
 * @param {number} delay - Delay in ms
 * @returns {any} - Debounced value
 */
export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

export default {
  useMediaQuery,
  useBreakpoints,
  useReducedMotion,
  useDarkMode,
  useScrollTo,
  useIntersectionObserver,
  useKeyboardNavigation,
  useLocalStorage,
  useDebounce,
};