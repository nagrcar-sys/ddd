// Utility functions for web-base

import { 
  Sparkles, Wrench, Home, Building, Truck, Leaf, Paintbrush, Hammer, 
  Shield, Award, Users, Clock, Heart, TrendingUp, CheckCircle, MessageCircle, Star,
  ChevronLeft, ChevronRight, X, Expand, MapPin, Phone, Mail, Send, CheckCircle as CheckCircleIcon, AlertCircle,
  Quote, ArrowRight, Menu, Facebook, Instagram, Twitter,
  BookOpen, GraduationCap, Languages, Calculator, ClipboardCheck, UserCheck,
  HeartHandshake, Lightbulb, Target, BookOpenCheck
} from 'lucide-react';

/**
 * Icon name to component mapping
 * Only includes icons actually used in the project
 */
export const iconMap = {
  // Service icons
  sparkles: Sparkles,
  wrench: Wrench,
  home: Home,
  building: Building,
  truck: Truck,
  leaf: Leaf,
  paintbrush: Paintbrush,
  hammer: Hammer,
  tool: Hammer, // alias for backward compatibility
  
  // Benefit/Trust icons
  shield: Shield,
  award: Award,
  users: Users,
  clock: Clock,
  heart: Heart,
  trendingup: TrendingUp,
  checkcircle: CheckCircle,
  messagecircle: MessageCircle,
  star: Star,

  // Academic icons
  bookopen: BookOpen,
  bookopencheck: BookOpenCheck,
  graduationcap: GraduationCap,
  languages: Languages,
  calculator: Calculator,
  clipboardcheck: ClipboardCheck,
  usercheck: UserCheck,
  hearthandshake: HeartHandshake,
  lightbulb: Lightbulb,
  target: Target,
  
  // UI icons
  chevronleft: ChevronLeft,
  chevronright: ChevronRight,
  x: X,
  expand: Expand,
  mappin: MapPin,
  phone: Phone,
  mail: Mail,
  send: Send,
  checkcircleicon: CheckCircleIcon,
  alertcircle: AlertCircle,
  quote: Quote,
  arrowright: ArrowRight,
  menu: Menu,
  
  // Social icons
  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter,
};

/**
 * Get icon component by name (case-insensitive)
 * @param {string} name - Icon name
 * @param {Component} fallback - Fallback component (default: Sparkles)
 * @returns {Component} - Lucide React component
 */
export function getIcon(name, fallback = Sparkles) {
  if (!name) return fallback;
  const normalized = name.toLowerCase().replace(/[^a-z]/g, '');
  return iconMap[normalized] || fallback;
}

/**
 * Validate icon name exists in lucide-react
 * @param {string} name - Icon name to validate
 * @returns {boolean} - Whether icon exists
 */
export function validateIcon(name) {
  if (!name) return false;
  const normalized = name.toLowerCase().replace(/[^a-z]/g, '');
  return normalized in iconMap;
}

/**
 * Get all available icon names
 * @returns {string[]} - Array of available icon names
 */
export function getAvailableIcons() {
  return Object.keys(iconMap);
}

/**
 * Class name utility - conditionally join class names
 * @param {...(string|Object|Array)} args - Class names
 * @returns {string} - Joined class names
 */
export function cn(...args) {
  return args
    .flat()
    .filter(Boolean)
    .map(arg => {
      if (typeof arg === 'object') {
        return Object.entries(arg)
          .filter(([, value]) => value)
          .map(([key]) => key)
          .join(' ');
      }
      return arg;
    })
    .join(' ');
}

/**
 * Format phone number for tel: links
 * @param {string} phone - Phone number
 * @returns {string} - Formatted for tel:
 */
export function formatPhoneForTel(phone) {
  return phone.replace(/[\s\-\(\)]/g, '');
}

/**
 * Generate Google Maps URL from address
 * @param {string} address - Full address
 * @returns {string} - Google Maps URL
 */
export function getGoogleMapsUrl(address) {
  return 'https://maps.google.com/?q=' + encodeURIComponent(address);
}

/**
 * Generate mailto: link
 * @param {string} email - Email address
 * @returns {string} - mailto: link
 */
export function getMailtoLink(email) {
  return 'mailto:' + email;
}

/**
 * Generate tel: link
 * @param {string} phone - Phone number
 * @returns {string} - tel: link
 */
export function getTelLink(phone) {
  return 'tel:' + formatPhoneForTel(phone);
}

/**
 * Build initials for avatar fallbacks (no image needed).
 * @param {string} name - Full name
 * @returns {string} - Up to two uppercase initials
 */
export function getInitials(name) {
  return String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

/**
 * Debounce function
 * @param {Function} fn - Function to debounce
 * @param {number} delay - Delay in ms
 * @returns {Function} - Debounced function
 */
export function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Throttle function
 * @param {Function} fn - Function to throttle
 * @param {number} limit - Limit in ms
 * @returns {Function} - Throttled function
 */
export function throttle(fn, limit) {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Generate unique ID
 * @returns {string} - Unique ID
 */
export function generateId() {
  return Math.random().toString(36).substring(2, 11);
}

/**
 * Slugify string
 * @param {string} str - String to slugify
 * @returns {string} - Slugified string
 */
export function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncate string with ellipsis
 * @param {string} str - String to truncate
 * @param {number} length - Max length
 * @returns {string} - Truncated string
 */
export function truncate(str, length = 100) {
  if (str.length <= length) return str;
  return str.substring(0, length).trim() + '...';
}

/**
 * Format number with locale
 * @param {number} num - Number to format
 * @param {string} locale - Locale (default: 'es-ES')
 * @returns {string} - Formatted number
 */
export function formatNumber(num, locale = 'es-ES') {
  return new Intl.NumberFormat(locale).format(num);
}

/**
 * Deep clone object
 * @param {Object} obj - Object to clone
 * @returns {Object} - Cloned object
 */
export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Check if value is empty (null, undefined, empty string, empty array, empty object)
 * @param {any} value - Value to check
 * @returns {boolean} - Whether value is empty
 */
export function isEmpty(value) {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
}

export default {
  iconMap,
  getIcon,
  validateIcon,
  getAvailableIcons,
  cn,
  formatPhoneForTel,
  getGoogleMapsUrl,
  getMailtoLink,
  getTelLink,
  getInitials,
  debounce,
  throttle,
  generateId,
  slugify,
  truncate,
  formatNumber,
  deepClone,
  isEmpty,
};