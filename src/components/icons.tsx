// ============================================================
// DevSnippets - Icon Set (Lucide React Native)
// ============================================================

import React from 'react';
import {
  Home,
  Code2,
  Star,
  Folder,
  Settings,
  Plus,
  Search,
  X,
  Copy,
  Share2,
  Download,
  Trash2,
  Edit3,
  Zap,
  Pin,
  ChevronRight,
  ChevronLeft,
  RefreshCw,
  FolderPlus,
  File,
  FileCode,
  Files,
  Heart,
  Bookmark,
  Clock,
  Cloud,
  ArrowLeft,
} from 'lucide-react-native';

interface IconProps {
  size?: number;
  color?: string;
}

// Navigation
export function HomeIcon({ size = 20, color = '#ABABAD' }: IconProps) {
  return <Home size={size} color={color} strokeWidth={1.8} />;
}

export function CodeIcon({ size = 20, color = '#ABABAD' }: IconProps) {
  return <Code2 size={size} color={color} strokeWidth={1.8} />;
}

export function StarIcon({ size = 20, color = '#ABABAD', filled = false }: IconProps & { filled?: boolean }) {
  return <Star size={size} color={color} strokeWidth={1.8} fill={filled ? color : 'none'} />;
}

export function FolderIcon({ size = 20, color = '#ABABAD' }: IconProps) {
  return <Folder size={size} color={color} strokeWidth={1.8} />;
}

export function SettingsIcon({ size = 20, color = '#ABABAD' }: IconProps) {
  return <Settings size={size} color={color} strokeWidth={1.8} />;
}

// Actions
export function PlusIcon({ size = 20, color = '#FFFFFF' }: IconProps) {
  return <Plus size={size} color={color} strokeWidth={2} />;
}

export function SearchIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <Search size={size} color={color} strokeWidth={2} />;
}

export function CloseIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <X size={size} color={color} strokeWidth={2} />;
}

export function CopyIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <Copy size={size} color={color} strokeWidth={1.8} />;
}

export function ShareIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <Share2 size={size} color={color} strokeWidth={1.8} />;
}

export function DownloadIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <Download size={size} color={color} strokeWidth={1.8} />;
}

export function TrashIcon({ size = 16, color = '#E01E5A' }: IconProps) {
  return <Trash2 size={size} color={color} strokeWidth={1.8} />;
}

export function EditIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <Edit3 size={size} color={color} strokeWidth={1.8} />;
}

export function BoltIcon({ size = 16, color = '#36C5F0' }: IconProps) {
  return <Zap size={size} color={color} strokeWidth={1.8} />;
}

export function PinIcon({ size = 14, color = '#ECB22E' }: IconProps) {
  return <Pin size={size} color={color} strokeWidth={2} />;
}

export function ChevronRightIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <ChevronRight size={size} color={color} strokeWidth={2} />;
}

export function ChevronLeftIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <ChevronLeft size={size} color={color} strokeWidth={2} />;
}

export function ArrowLeftIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <ArrowLeft size={size} color={color} strokeWidth={2} />;
}

export function RefreshIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <RefreshCw size={size} color={color} strokeWidth={2} />;
}

export function FolderPlusIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <FolderPlus size={size} color={color} strokeWidth={1.8} />;
}

export function FileIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <File size={size} color={color} strokeWidth={1.8} />;
}

export function FileCodeIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <FileCode size={size} color={color} strokeWidth={1.8} />;
}

export function DuplicateIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <Files size={size} color={color} strokeWidth={1.8} />;
}

export function BookmarkIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <Bookmark size={size} color={color} strokeWidth={1.8} />;
}

export function ClockIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <Clock size={size} color={color} strokeWidth={1.8} />;
}

export function CloudIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <Cloud size={size} color={color} strokeWidth={1.8} />;
}

// Language badge icons (actual logos from devicons)
import JavaScriptLogo from '@/assets/images/languages/javascript.svg';
import TypeScriptLogo from '@/assets/images/languages/typescript.svg';
import ReactLogo from '@/assets/images/languages/react.svg';
import PythonLogo from '@/assets/images/languages/python.svg';
import JavaLogo from '@/assets/images/languages/java.svg';
import CppLogo from '@/assets/images/languages/cplusplus.svg';
import GoLogo from '@/assets/images/languages/go.svg';
import RustLogo from '@/assets/images/languages/rust.svg';
import SwiftLogo from '@/assets/images/languages/swift.svg';
import KotlinLogo from '@/assets/images/languages/kotlin.svg';
import HtmlLogo from '@/assets/images/languages/html.svg';
import CssLogo from '@/assets/images/languages/css.svg';
import SqlLogo from '@/assets/images/languages/sql.svg';
import ShellLogo from '@/assets/images/languages/shell.svg';

export function JSIcon({ size = 16 }: { size?: number }) {
  return <JavaScriptLogo width={size} height={size} />;
}

export function TSIcon({ size = 16 }: { size?: number }) {
  return <TypeScriptLogo width={size} height={size} />;
}

export function ReactIcon({ size = 16 }: { size?: number }) {
  return <ReactLogo width={size} height={size} />;
}

export function PythonIcon({ size = 16 }: { size?: number }) {
  return <PythonLogo width={size} height={size} />;
}

export function JavaIcon({ size = 16 }: { size?: number }) {
  return <JavaLogo width={size} height={size} />;
}

export function CppIcon({ size = 16 }: { size?: number }) {
  return <CppLogo width={size} height={size} />;
}

export function GoIcon({ size = 16 }: { size?: number }) {
  return <GoLogo width={size} height={size} />;
}

export function RustIcon({ size = 16 }: { size?: number }) {
  return <RustLogo width={size} height={size} />;
}

export function SwiftIcon({ size = 16 }: { size?: number }) {
  return <SwiftLogo width={size} height={size} />;
}

export function KotlinIcon({ size = 16 }: { size?: number }) {
  return <KotlinLogo width={size} height={size} />;
}

export function HtmlIcon({ size = 16 }: { size?: number }) {
  return <HtmlLogo width={size} height={size} />;
}

export function CssIcon({ size = 16 }: { size?: number }) {
  return <CssLogo width={size} height={size} />;
}

export function SqlIcon({ size = 16 }: { size?: number }) {
  return <SqlLogo width={size} height={size} />;
}

export function ShellIcon({ size = 16 }: { size?: number }) {
  return <ShellLogo width={size} height={size} />;
}

export function GenericLangIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <FileCode size={size} color={color} strokeWidth={1.8} />;
}
