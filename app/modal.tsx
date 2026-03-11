import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { addTodo, updateTodo } from '@/lib/database';
import { Todo } from '@/types/todo';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Priority = 'low' | 'medium' | 'high';

const PRIORITY_OPTIONS: { value: Priority; label: string; color: string; icon: any }[] = [
  { value: 'low', label: 'Low', color: '#34C759', icon: 'leaf' },
  { value: 'medium', label: 'Medium', color: '#FF9500', icon: 'alert-circle' },
  { value: 'high', label: 'High', color: '#FF4B4B', icon: 'flame' },
];

export default function ModalScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string; title?: string; description?: string; priority?: string }>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const isEdit = !!params.id;

  const [title, setTitle] = useState(params.title ?? '');
  const [description, setDescription] = useState(params.description ?? '');
  const [priority, setPriority] = useState<Priority>((params.priority as Priority) ?? 'medium');
  const [completed, setCompleted] = useState(false);

  const theme = {
    bg: isDark ? '#0F0F1A' : '#F5F5FF',
    card: isDark ? '#1C1C2E' : '#FFFFFF',
    cardBorder: isDark ? '#2C2C3E' : '#E8E8F0',
    text: isDark ? '#FFFFFF' : '#1A1A2E',
    subtext: isDark ? '#8E8EA0' : '#6B6B80',
    input: isDark ? '#2C2C3E' : '#F0F0FF',
    inputBorder: isDark ? '#3C3C4E' : '#DCDCF0',
    accent: '#6C63FF',
    accentLight: isDark ? '#2D2B5E' : '#EEEdFF',
    placeholder: isDark ? '#5E5E70' : '#AEAEC0',
  };

  function handleSave() {
    if (!title.trim()) {
      Alert.alert('Oops!', 'Judul todo tidak boleh kosong ya 😊');
      return;
    }

    if (isEdit && params.id) {
      updateTodo(Number(params.id), {
        title: title.trim(),
        description: description.trim(),
        priority,
      });
    } else {
      addTodo({
        title: title.trim(),
        description: description.trim(),
        priority,
        completed: false,
      });
    }

    router.back();
  }

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: theme.bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={[styles.closeBtn, { backgroundColor: theme.card, borderColor: theme.cardBorder }]} onPress={() => router.back()}>
            <Ionicons name="close" size={20} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>
            {isEdit ? '✏️ Edit Todo' : '✨ Todo Baru'}
          </Text>
          <TouchableOpacity style={[styles.saveBtn, { backgroundColor: theme.accent }]} onPress={handleSave}>
            <Ionicons name="checkmark" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Title Input */}
        <View style={[styles.inputGroup, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.inputLabel}>
            <Ionicons name="create-outline" size={16} color={theme.accent} />
            <Text style={[styles.labelText, { color: theme.subtext }]}>Judul</Text>
          </View>
          <TextInput
            style={[styles.input, { color: theme.text }]}
            value={title}
            onChangeText={setTitle}
            placeholder="Apa yang mau dikerjakan?"
            placeholderTextColor={theme.placeholder}
            maxLength={100}
            multiline
          />
          <Text style={[styles.charCount, { color: theme.placeholder }]}>{title.length}/100</Text>
        </View>

        {/* Description Input */}
        <View style={[styles.inputGroup, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.inputLabel}>
            <Ionicons name="document-text-outline" size={16} color={theme.accent} />
            <Text style={[styles.labelText, { color: theme.subtext }]}>Deskripsi (opsional)</Text>
          </View>
          <TextInput
            style={[styles.input, styles.textArea, { color: theme.text }]}
            value={description}
            onChangeText={setDescription}
            placeholder="Tambah detail atau catatan..."
            placeholderTextColor={theme.placeholder}
            maxLength={300}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
          <Text style={[styles.charCount, { color: theme.placeholder }]}>{description.length}/300</Text>
        </View>

        {/* Priority Selector */}
        <View style={[styles.inputGroup, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.inputLabel}>
            <Ionicons name="flag-outline" size={16} color={theme.accent} />
            <Text style={[styles.labelText, { color: theme.subtext }]}>Prioritas</Text>
          </View>
          <View style={styles.priorityRow}>
            {PRIORITY_OPTIONS.map((opt) => {
              const isSelected = priority === opt.value;
              return (
                <TouchableOpacity
                  key={opt.value}
                  style={[
                    styles.priorityBtn,
                    { borderColor: isSelected ? opt.color : theme.cardBorder, backgroundColor: isSelected ? opt.color + '20' : theme.input },
                  ]}
                  onPress={() => setPriority(opt.value)}
                >
                  <Ionicons name={opt.icon} size={16} color={isSelected ? opt.color : theme.subtext} />
                  <Text style={[styles.priorityLabel, { color: isSelected ? opt.color : theme.subtext, fontWeight: isSelected ? '700' : '500' }]}>
                    {opt.label}
                  </Text>
                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={14} color={opt.color} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Tips */}
        <View style={[styles.tipsCard, { backgroundColor: theme.accentLight }]}>
          <Ionicons name="bulb-outline" size={16} color={theme.accent} />
          <Text style={[styles.tipsText, { color: theme.accent }]}>
            {isEdit ? 'Edit info todo kamu lalu tekan ✓ untuk simpan.' : 'Isi judul, tambah deskripsi, pilih prioritas, lalu tekan ✓!'}
          </Text>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={[styles.saveBtnFull, { backgroundColor: theme.accent }]} onPress={handleSave}>
          <Ionicons name={isEdit ? 'save-outline' : 'add-circle-outline'} size={22} color="#FFF" />
          <Text style={styles.saveBtnText}>{isEdit ? 'Simpan Perubahan' : 'Tambah Todo'}</Text>
        </TouchableOpacity>

        {isEdit && (
          <TouchableOpacity style={[styles.cancelBtn, { borderColor: theme.cardBorder }]} onPress={() => router.back()}>
            <Text style={[styles.cancelText, { color: theme.subtext }]}>Batal</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 20, paddingTop: Platform.OS === 'ios' ? 60 : 40, paddingBottom: 60 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: { fontSize: 20, fontWeight: '800' },
  saveBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  inputGroup: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
  },
  inputLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  labelText: { fontSize: 13, fontWeight: '600' },
  input: { fontSize: 16, fontWeight: '500', lineHeight: 22 },
  textArea: { minHeight: 90 },
  charCount: { fontSize: 11, textAlign: 'right', marginTop: 6 },

  priorityRow: { flexDirection: 'row', gap: 10 },
  priorityBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 2,
  },
  priorityLabel: { fontSize: 13 },

  tipsCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
  },
  tipsText: { flex: 1, fontSize: 13, fontWeight: '500', lineHeight: 20 },

  saveBtnFull: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: 18,
    marginBottom: 12,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  saveBtnText: { fontSize: 17, fontWeight: '800', color: '#FFF' },

  cancelBtn: {
    paddingVertical: 14,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
  },
  cancelText: { fontSize: 15, fontWeight: '600' },
});
