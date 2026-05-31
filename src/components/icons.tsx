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
import Svg, { Rect, Path } from 'react-native-svg';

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

// Language badge icons (colored squares with letters)
export function JSIcon({ size = 16 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Rect width={16} height={16} rx={3} fill="#F7DF1E" />
      <Path d="M4.5 12.3c.3.5.7.8 1.3.8.5 0 .9-.3.9-.7 0-.5-.4-.7-1-1l-.3-.1c-1-.4-1.7-1-1.7-2.1 0-1 .8-1.8 2-1.8.9 0 1.5.3 1.9 1.1l-1 .7c-.2-.4-.5-.6-.9-.6-.4 0-.6.2-.6.5 0 .4.2.5.8.8l.3.1c1.2.5 1.9 1 1.9 2.2 0 1.2-1 1.9-2.3 1.9-1.3 0-2.1-.6-2.5-1.4l1.2-.4zm5.2 0c.2.4.4.7.9.7.4 0 .7-.2.7-.7V8.2h1.4v4.2c0 1.1-.7 1.7-1.7 1.7-1 0-1.5-.5-1.8-1.1l1.1-.5h-.6z" fill="#000" />
    </Svg>
  );
}

export function TSIcon({ size = 16 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Rect width={16} height={16} rx={3} fill="#3178C6" />
      <Path d="M4 8.5h1.5V13h1.2V8.5H8.2V7.5H4v1zm5.5-1v1h1.5V13h1.2V8.5H13.7v-1h-4.2z" fill="#FFF" />
    </Svg>
  );
}

export function PythonIcon({ size = 16 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Rect width={16} height={16} rx={3} fill="#3776AB" />
      <Path d="M5.5 3C4.7 3 4 3.7 4 4.5V7h4v.5H5C3.9 7.5 3 8.4 3 9.5v2C3 12.3 3.7 13 4.5 13H6l.5-.5V10h3.5v-.5H7V9h4c.6 0 1-.4 1-1V5.5C12 4.7 11.3 4 10.5 4H8.5l-.5.5V7H5V4.5c0-.3.2-.5.5-.5h1V3h-1zM6 4.5a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1zm4 6a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1z" fill="#FFF" />
    </Svg>
  );
}

export function GoIcon({ size = 16 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Rect width={16} height={16} rx={3} fill="#00ADD8" />
      <Path d="M4 7.5h2.5v1H4v-1zm5.5 0H12v1H9.5v-1zM7 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z" fill="#FFF" />
    </Svg>
  );
}

export function RustIcon({ size = 16 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Rect width={16} height={16} rx={3} fill="#CE422B" />
      <Path d="M8 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 1.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z" fill="#FFF" />
    </Svg>
  );
}

export function GenericLangIcon({ size = 16, color = '#ABABAD' }: IconProps) {
  return <FileCode size={size} color={color} strokeWidth={1.8} />;
}
