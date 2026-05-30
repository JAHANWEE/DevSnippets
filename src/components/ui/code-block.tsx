// ============================================================
// DevSnippets - Code Block (GitHub-style code viewer)
// ============================================================

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '@/hooks';
import { borderRadius, fontSize, spacing } from '@/constants/theme';

interface CodeBlockProps {
  code: string;
  language?: string;
  maxLines?: number;
  showLineNumbers?: boolean;
}

const KEYWORDS: Record<string, string[]> = {
  JavaScript: ['const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'class', 'import', 'export', 'from', 'default', 'async', 'await', 'try', 'catch', 'throw', 'new', 'this', 'typeof', 'instanceof'],
  TypeScript: ['const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'class', 'import', 'export', 'from', 'default', 'async', 'await', 'try', 'catch', 'throw', 'new', 'this', 'typeof', 'instanceof', 'interface', 'type', 'enum', 'implements', 'extends'],
  Python: ['def', 'class', 'import', 'from', 'return', 'if', 'elif', 'else', 'for', 'while', 'try', 'except', 'raise', 'with', 'as', 'lambda', 'yield', 'pass', 'break', 'continue', 'and', 'or', 'not', 'in', 'is', 'None', 'True', 'False'],
  Go: ['func', 'package', 'import', 'return', 'if', 'else', 'for', 'range', 'switch', 'case', 'default', 'struct', 'interface', 'type', 'var', 'const', 'defer', 'go', 'chan', 'map', 'make', 'nil'],
  Rust: ['fn', 'let', 'mut', 'pub', 'struct', 'enum', 'impl', 'trait', 'use', 'mod', 'return', 'if', 'else', 'for', 'while', 'loop', 'match', 'self', 'Self', 'where', 'async', 'await'],
};

export function CodeBlock({ code, language = 'JavaScript', maxLines, showLineNumbers = true }: CodeBlockProps) {
  const { theme } = useTheme();

  const lines = maxLines ? code.split('\n').slice(0, maxLines) : code.split('\n');
  const keywords = KEYWORDS[language] || KEYWORDS.JavaScript || [];

  const highlightLine = (line: string, lineIndex: number) => {
    const tokens = line.split(/(\s+|[{}()\[\];,.:=<>!&|+\-*/'"``])/);

    return (
      <View key={lineIndex} style={styles.line}>
        {showLineNumbers && (
          <Text style={[styles.lineNumber, { color: theme.textSecondary + '50' }]}>
            {String(lineIndex + 1).padStart(3, ' ')}
          </Text>
        )}
        <Text style={styles.lineContent}>
          {tokens.map((token, i) => {
            let color = theme.text + 'DD';

            if (keywords.includes(token)) {
              color = '#E01E5A';
            } else if (/^['"`]/.test(token)) {
              color = '#2EB67D';
            } else if (/^\d+$/.test(token)) {
              color = '#ECB22E';
            } else if (/^\/\//.test(token) || /^#/.test(token)) {
              color = theme.textSecondary;
            }

            return (
              <Text key={i} style={{ color, fontFamily: 'monospace' }}>
                {token}
              </Text>
            );
          })}
        </Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background, borderColor: theme.border }]}>
      {language && (
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <Text style={[styles.language, { color: theme.textSecondary }]}>{language}</Text>
          <Text style={[styles.lineCount, { color: theme.textSecondary }]}>
            {code.split('\n').length} lines
          </Text>
        </View>
      )}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.codeContainer}>
          {lines.map((line, index) => highlightLine(line, index))}
          {maxLines && code.split('\n').length > maxLines && (
            <Text style={[styles.moreLines, { color: theme.textSecondary }]}>
              ⋯ {code.split('\n').length - maxLines} more lines
            </Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderBottomWidth: 1,
  },
  language: {
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
  lineCount: {
    fontSize: fontSize.xs,
  },
  codeContainer: {
    padding: 10,
    minWidth: '100%',
  },
  line: {
    flexDirection: 'row',
    minHeight: 18,
  },
  lineNumber: {
    width: 28,
    fontSize: 11,
    fontFamily: 'monospace',
    textAlign: 'right',
    marginRight: 12,
  },
  lineContent: {
    flex: 1,
    fontSize: 12,
    fontFamily: 'monospace',
    lineHeight: 18,
  },
  moreLines: {
    fontSize: fontSize.xs,
    fontStyle: 'italic',
    marginTop: spacing.sm,
    paddingLeft: 40,
  },
});
