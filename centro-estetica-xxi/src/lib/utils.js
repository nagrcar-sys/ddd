// Utility functions for web-base
import {
  Sparkles, Wrench, Home, Building, Building2, Truck, Leaf, Paintbrush, Hammer,
  Shield, ShieldCheck, Award, Users, Clock, Heart, HeartHandshake, TrendingUp, TrendingDown, CheckCircle, MessageCircle, Star,
  ChevronLeft, ChevronRight, X, Expand, MapPin, Phone, Mail, Send, AlertCircle,
  Quote, ArrowRight, Menu, Facebook, Instagram, Twitter, Linkedin, Youtube,
  BookOpen, BookOpenCheck, GraduationCap, Languages, Calculator, ClipboardCheck, UserCheck, Lightbulb, Target,
  Smile, Scissors, Brush, Flower, Flower2, Hand, Gem, Coffee, Bed, ShoppingBag, Laptop, Stethoscope, Dumbbell, Apple, Activity,
  Utensils, ChefHat, IceCream, Wine, Key, PieChart, Scale, Calendar, Gift, CreditCard, Zap, UserRound, HelpCircle,
  Camera, Image, BadgeCheck, Handshake, Briefcase, Landmark, Baby, PawPrint, Bone, Microscope, Syringe, Pill,
  Bike, Car, Plane, Wifi, Sun, Moon, Music, Film, Palette, Eye, Sparkle
} from 'lucide-react';

export const iconMap = {
  sparkles: Sparkles,
  wrench: Wrench,
  home: Home,
  building: Building,
  building2: Building2,
  truck: Truck,
  leaf: Leaf,
  paintbrush: Paintbrush,
  hammer: Hammer,
  tool: Hammer,

  shield: Shield,
  shieldcheck: ShieldCheck,
  award: Award,
  users: Users,
  clock: Clock,
  heart: Heart,
  hearthandshake: HeartHandshake,
  trendingup: TrendingUp,
  trendingdown: TrendingDown,
  checkcircle: CheckCircle,
  messagecircle: MessageCircle,
  star: Star,
  badgecheck: BadgeCheck,
  handshake: Handshake,
  briefcase: Briefcase,
  landmark: Landmark,

  chevronleft: ChevronLeft,
  chevronright: ChevronRight,
  x: X,
  expand: Expand,
  mappin: MapPin,
  phone: Phone,
  mail: Mail,
  send: Send,
  alertcircle: AlertCircle,
  quote: Quote,
  arrowright: ArrowRight,
  menu: Menu,

  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter,
  linkedin: Linkedin,
  youtube: Youtube,

  bookopen: BookOpen,
  bookopencheck: BookOpenCheck,
  graduationcap: GraduationCap,
  languages: Languages,
  calculator: Calculator,
  clipboardcheck: ClipboardCheck,
  usercheck: UserCheck,
  lightbulb: Lightbulb,
  target: Target,
  smile: Smile,
  scissors: Scissors,
  brush: Brush,
  flower: Flower,
  flower2: Flower2,
  hand: Hand,
  gem: Gem,
  coffee: Coffee,
  bed: Bed,
  shoppingbag: ShoppingBag,
  laptop: Laptop,
  stethoscope: Stethoscope,
  dumbbell: Dumbbell,
  apple: Apple,
  activity: Activity,
  utensils: Utensils,
  chefhat: ChefHat,
  icecream: IceCream,
  wine: Wine,
  key: Key,
  piechart: PieChart,
  scale: Scale,
  calendar: Calendar,
  gift: Gift,
  creditcard: CreditCard,
  zap: Zap,
  userround: UserRound,
  helpcircle: HelpCircle,
  camera: Camera,
  image: Image,
  baby: Baby,
  pawprint: PawPrint,
  bone: Bone,
  microscope: Microscope,
  syringe: Syringe,
  pill: Pill,
  bike: Bike,
  car: Car,
  plane: Plane,
  wifi: Wifi,
  sun: Sun,
  moon: Moon,
  music: Music,
  film: Film,
  palette: Palette,
  eye: Eye,
  sparkle: Sparkle,
};

export function getIcon(name, fallback = Sparkles) {
  if (!name) return fallback;
  const normalized = String(name).toLowerCase().replace(/[^a-z0-9]/g, '');
  return iconMap[normalized] || fallback;
}

export function validateIcon(name) {
  if (!name) return false;
  const normalized = String(name).toLowerCase().replace(/[^a-z0-9]/g, '');
  return normalized in iconMap;
}

export function cn(...args) {
  return args
    .flat()
    .filter(Boolean)
    .map((arg) => {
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

export function formatPhoneForTel(phone) {
  return String(phone || '').replace(/[\s\-()]/g, '');
}

export function getGoogleMapsUrl(address) {
  return 'https://maps.google.com/?q=' + encodeURIComponent(address || '');
}

export function getMailtoLink(email) {
  return 'mailto:' + String(email || '').trim();
}

export function getTelLink(phone) {
  return 'tel:' + formatPhoneForTel(phone);
}

export function getInitials(name) {
  return String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export function isExternalHref(href = '') {
  return /^(https?:\/\/|mailto:|tel:)/i.test(String(href));
}

export function isPlaceholder(value) {
  const s = String(value || '').trim();
  return !s || /^\{\{.+\}\}$/.test(s) || /^\[[^\]]+\]$/.test(s);
}

export function cleanText(value, fallback = '') {
  return isPlaceholder(value) ? fallback : String(value).trim();
}

export function normalizeArray(value) {
  return Array.isArray(value) ? value.filter(Boolean) : [];
}
