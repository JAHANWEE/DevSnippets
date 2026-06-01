// ============================================================
// DevSnippets - Settings Screen (Clean sections)
// ============================================================

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme, useHaptics } from '@/hooks';
import { useAppStore, useSnippetsStore } from '@/store';
import { ScreenContainer } from '@/components/ui/screen-container';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getAvailableProviders } from '@/services/ai-provider';
import { setAPIKey, deleteAPIKey, hasAPIKey } from '@/services/secure-store';
import { exportAllSnippets } from '@/services/export';
import { getStorageUsage, formatFileSize } from '@/services/file-system';
import { APP_NAME, APP_VERSION } from '@/constants';
import { borderRadius, fontSize, spacing, palette } from '@/constants/theme';
import { AIProviderId } from '@/types';

export default function SettingsScreen() {
  const { theme } = useTheme();
  const haptics = useHaptics();
  const router = useRouter();
  const { themeMode, toggleTheme, aiProvider, setAIProvider, showToast } = useAppStore();
  const { snippets } = useSnippetsStore();

  const [apiKeyInput, setApiKeyInput] = useState('');
  const [hasKey, setHasKey] = useState<Record<string, boolean>>({});
  const [storageInfo, setStorageInfo] = useState({ total: 0, snippets: 0, files: 0, backups: 0 });

  const providers = getAvailableProviders();

  useEffect(() => {
    const loadInitialData = async () => {
      const keys: Record<string, boolean> = {};
      for (const p of getAvailableProviders()) {
        keys[p.id] = await hasAPIKey(p.id);
      }
      setHasKey(keys);

      const usage = await getStorageUsage();
      setStorageInfo(usage);
    };

    loadInitialData();
  }, []);

  const checkKeys = async () => {
    const keys: Record<string, boolean> = {};
    for (const p of providers) {
      keys[p.id] = await hasAPIKey(p.id);
    }
    setHasKey(keys);
  };

  const handleSaveKey = async () => {
    if (apiKeyInput.trim()) {
      const key = apiKeyInput.trim();
      const provider = key.startsWith('sk-or-') ? 'openrouter' : aiProvider as AIProviderId;
      await setAPIKey(provider, key);
      if (provider !== aiProvider) {
        await setAIProvider(provider);
      }
      setApiKeyInput('');
      await checkKeys();
      haptics.success();
      showToast(provider === 'openrouter' ? 'OpenRouter API key saved' : 'API key saved');
    }
  };

  const handleDeleteKey = async (provider: string) => {
    Alert.alert('Remove Key', `Remove ${provider} API key?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          await deleteAPIKey(provider as AIProviderId);
          await checkKeys();
          haptics.medium();
          showToast('Key removed');
        },
      },
    ]);
  };

  const handleExport = async () => {
    try {
      await exportAllSnippets(snippets);
      haptics.success();
      showToast('Backup exported');
    } catch {
      showToast('Export failed');
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScreenContainer>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Settings</Text>
        </View>

        {/* Appearance */}
        <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>APPEARANCE</Text>
        <View style={[styles.section, { borderColor: theme.border }]}>
          <Pressable
            onPress={() => { toggleTheme(); haptics.light(); }}
            style={[styles.row, { borderBottomColor: theme.border }]}
          >
            <Text style={[styles.rowLabel, { color: theme.text }]}>Theme</Text>
            <Text style={[styles.rowValue, { color: theme.textSecondary }]}>
              {themeMode === 'dark' ? 'Dark' : 'Light'}
            </Text>
          </Pressable>
        </View>

        {/* AI Provider */}
        <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>AI PROVIDER</Text>
        <View style={[styles.section, { borderColor: theme.border }]}>
          {providers.map((provider, i) => (
            <Pressable
              key={provider.id}
              onPress={() => { setAIProvider(provider.id); haptics.selection(); }}
              style={[
                styles.row,
                { borderBottomColor: theme.border },
                i === providers.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <View>
                <Text style={[styles.rowLabel, { color: theme.text }]}>{provider.name}</Text>
                <Text style={[styles.rowMeta, { color: theme.textSecondary }]}>{provider.model}</Text>
              </View>
              <View style={styles.rowRight}>
                {hasKey[provider.id] && (
                  <Pressable onPress={() => handleDeleteKey(provider.id)}>
                    <Text style={[styles.keyBadge, { color: palette.green }]}>●</Text>
                  </Pressable>
                )}
                {aiProvider === provider.id && (
                  <Text style={[styles.checkmark, { color: palette.accent }]}>✓</Text>
                )}
              </View>
            </Pressable>
          ))}
        </View>

        {/* API Key Input */}
        <View style={styles.keySection}>
          <Input
            label={`${providers.find((p) => p.id === aiProvider)?.name} API Key`}
            value={apiKeyInput}
            onChangeText={setApiKeyInput}
            placeholder={aiProvider === 'openrouter' ? 'sk-or-...' : 'sk-...'}
            secureTextEntry
            containerStyle={{ marginBottom: spacing.sm }}
          />
          <Button title="Save key" onPress={handleSaveKey} size="sm" disabled={!apiKeyInput.trim()} />
        </View>

        {/* Data */}
        <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>DATA</Text>
        <View style={[styles.section, { borderColor: theme.border }]}>
          <Pressable onPress={handleExport} style={[styles.row, { borderBottomColor: theme.border }]}>
            <Text style={[styles.rowLabel, { color: theme.text }]}>Export all snippets</Text>
            <Text style={[styles.rowValue, { color: theme.textSecondary }]}>JSON</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/import')} style={[styles.row, { borderBottomColor: theme.border }]}>
            <Text style={[styles.rowLabel, { color: theme.text }]}>Import snippets</Text>
            <Text style={[styles.rowValue, { color: theme.textSecondary }]}>JSON</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/stats')} style={[styles.row, { borderBottomColor: theme.border }]}>
            <Text style={[styles.rowLabel, { color: theme.text }]}>Statistics</Text>
            <Text style={[styles.rowValue, { color: theme.textSecondary }]}>{snippets.length} snippets</Text>
          </Pressable>
          <View style={styles.row}>
            <Text style={[styles.rowLabel, { color: theme.text }]}>Storage</Text>
            <Text style={[styles.rowValue, { color: theme.textSecondary }]}>
              {formatFileSize(storageInfo.total)}
            </Text>
          </View>
        </View>

        {/* About */}
        <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>ABOUT</Text>
        <View style={[styles.section, { borderColor: theme.border }]}>
          <View style={styles.row}>
            <Text style={[styles.rowLabel, { color: theme.text }]}>{APP_NAME}</Text>
            <Text style={[styles.rowValue, { color: theme.textSecondary }]}>v{APP_VERSION}</Text>
          </View>
        </View>
      </ScreenContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    paddingTop: spacing.lg,
    marginBottom: spacing.xxl,
  },
  title: {
    fontSize: fontSize.screenTitle,
    fontWeight: '700',
  },
  sectionLabel: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
    marginTop: spacing.lg,
  },
  section: {
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
  },
  rowLabel: {
    fontSize: fontSize.body,
    fontWeight: '400',
  },
  rowMeta: {
    fontSize: fontSize.xs,
    marginTop: 1,
  },
  rowValue: {
    fontSize: fontSize.caption,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  keyBadge: {
    fontSize: 10,
  },
  checkmark: {
    fontSize: 16,
    fontWeight: '600',
  },
  keySection: {
    marginTop: spacing.lg,
  },
});
