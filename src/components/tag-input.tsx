// ============================================================
// DevSnippets - Tag Input (Compact chip input)
// ============================================================

import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/hooks';
import { borderRadius, fontSize, spacing } from '@/constants/theme';

interface TagInputProps {
  tags: string[];
  onTagsChange: (tags: string[]) => void;
  placeholder?: string;
}

export function TagInput({ tags, onTagsChange, placeholder = 'Add tag...' }: TagInputProps) {
  const { theme } = useTheme();
  const [input, setInput] = useState('');

  const addTag = () => {
    const tag = input.trim().toLowerCase();
    if (tag && !tags.includes(tag)) {
      onTagsChange([...tags, tag]);
    }
    setInput('');
  };

  const removeTag = (tag: string) => {
    onTagsChange(tags.filter((t) => t !== tag));
  };

  return (
    <View style={styles.container}>
      <View style={styles.tagsRow}>
        {tags.map((tag) => (
          <View key={tag} style={[styles.tag, { backgroundColor: theme.border + '60' }]}>
            <Text style={[styles.tagText, { color: theme.text }]}>{tag}</Text>
            <Pressable onPress={() => removeTag(tag)} hitSlop={4}>
              <Text style={[styles.removeIcon, { color: theme.textSecondary }]}>×</Text>
            </Pressable>
          </View>
        ))}
      </View>
      <View style={[styles.inputRow, { backgroundColor: theme.background, borderColor: theme.border }]}>
        <TextInput
          style={[styles.input, { color: theme.text }]}
          value={input}
          onChangeText={setInput}
          placeholder={placeholder}
          placeholderTextColor={theme.textSecondary}
          onSubmitEditing={addTag}
          returnKeyType="done"
          autoCapitalize="none"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: spacing.sm,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: borderRadius.sm,
    gap: 4,
  },
  tagText: {
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
  removeIcon: {
    fontSize: 14,
    fontWeight: '600',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
  },
  input: {
    flex: 1,
    fontSize: fontSize.body,
    paddingVertical: 8,
  },
});
