// ============================================================
// DevSnippets - File Attachment Service
// ============================================================

import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { Paths, Directory, File } from 'expo-file-system';
import { createFileRecord, deleteFileRecord, getFilesBySnippetId } from '@/database/files';
import { SnippetFile } from '@/types';
import { v4 as uuidv4 } from 'uuid';

const ATTACHMENTS_DIR = 'attachments';

function getAttachmentsDir(): Directory {
  return new Directory(Paths.document, ATTACHMENTS_DIR);
}

function ensureAttachmentsDir() {
  const dir = getAttachmentsDir();
  if (!dir.exists) {
    dir.create();
  }
  return dir;
}

export async function pickImage(): Promise<string | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    quality: 0.8,
    allowsEditing: false,
  });

  if (result.canceled || !result.assets[0]) return null;
  return result.assets[0].uri;
}

export async function pickDocument(): Promise<{ uri: string; name: string; size: number } | null> {
  const result = await DocumentPicker.getDocumentAsync({
    type: '*/*',
    copyToCacheDirectory: true,
  });

  if (result.canceled || !result.assets[0]) return null;
  const asset = result.assets[0];
  return { uri: asset.uri, name: asset.name, size: asset.size ?? 0 };
}

export async function attachFileToSnippet(
  snippetId: string,
  sourceUri: string,
  fileName: string,
  fileType: string,
  fileSize: number
): Promise<SnippetFile> {
  const dir = ensureAttachmentsDir();
  const ext = fileName.split('.').pop() || 'bin';
  const newName = `${uuidv4()}.${ext}`;
  const destFile = new File(dir, newName);

  // Copy file to app storage
  const sourceFile = new File(sourceUri);
  if (sourceFile.exists) {
    sourceFile.copy(destFile);
  }

  // Create DB record
  const record = await createFileRecord({
    name: fileName,
    path: destFile.uri,
    type: fileType,
    size: fileSize,
    snippetId,
  });

  return record;
}

export async function removeAttachment(fileId: string, filePath: string): Promise<void> {
  // Delete physical file
  const file = new File(filePath);
  if (file.exists) {
    file.delete();
  }
  // Delete DB record
  await deleteFileRecord(fileId);
}

export async function getSnippetAttachments(snippetId: string): Promise<SnippetFile[]> {
  return getFilesBySnippetId(snippetId);
}
