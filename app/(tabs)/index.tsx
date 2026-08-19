import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
  Platform,
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Todo } from '@/types/todo';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useTodoStore } from '@/stores/todo-store';

const PRIORITY_CONFIG = {
  high: { color: '#FF4B4B', label: 'High', icon: 'flame' as const },
  medium: { color: '#FF9500', label: 'Medium', icon: 'alert-circle' as const },
  low: { color: '#34C759', label: 'Low', icon: 'leaf' as const },
};

export default function TodoScreen() {
  const todos = useTodoStore((state) => state.todos);
  const filter = useTodoStore((state) => state.filter);
  const initialize = useTodoStore((state) => state.initialize);
  const setFilter = useTodoStore((state) => state.setFilter);
  const toggle = useTodoStore((state) => state.toggle);
  const remove = useTodoStore((state) => state.remove);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();

  const theme = {
    bg: isDark ? '#0F0F1A' : '#F5F5FF',
    card: isDark ? '#1C1C2E' : '#FFFFFF',
    cardBorder: isDark ? '#2C2C3E' : '#E8E8F0',
    text: isDark ? '#FFFFFF' : '#1A1A2E',
    subtext: isDark ? '#8E8EA0' : '#6B6B80',
    accent: '#6C63FF',
    accentLight: isDark ? '#2D2B5E' : '#EEEdFF',
    tabActive: isDark ? '#6C63FF' : '#6C63FF',
    tabBg: isDark ? '#1C1C2E' : '#FFFFFF',
    progressBg: isDark ? '#2C2C3E' : '#E8E8F0',
    danger: '#FF4B4B',
    success: '#34C759',
  };

  useFocusEffect(
    useCallback(() => {
      initialize();
    }, [initialize])
  );

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;
  const progress = totalCount === 0 ? 0 : completedCount / totalCount;

  function handleToggle(todo: Todo) {
    toggle(todo.id, !todo.completed);
  }

  function handleDelete(id: number) {
    Alert.alert('Hapus Todo', 'Yakin mau hapus todo ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: () => {
          remove(id);
        },
      },
    ]);
  }

  function handleEdit(todo: Todo) {
    router.push({ pathname: '/modal', params: { id: todo.id, title: todo.title, description: todo.description, priority: todo.priority } });
  }

  function handleAdd() {
    router.push('/modal');
  }

  const ProgressBar = () => {
    const pct = Math.round(progress * 100);
    return (
      <View style={[styles.progressCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <View style={styles.progressHeader}>
          <View>
            <Text style={[styles.progressTitle, { color: theme.text }]}>Progress Hari Ini</Text>
            <Text style={[styles.progressSub, { color: theme.subtext }]}>
              {completedCount} dari {totalCount} tugas selesai
            </Text>
          </View>
          <View style={[styles.progressBadge, { backgroundColor: theme.accentLight }]}>
            <Text style={[styles.progressPct, { color: theme.accent }]}>{pct}%</Text>
          </View>
        </View>
        <View style={[styles.progressTrack, { backgroundColor: theme.progressBg }]}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${pct}%`,
                backgroundColor: pct === 100 ? theme.success : theme.accent,
              },
            ]}
          />
        </View>
        {pct === 100 && totalCount > 0 && (
          <Text style={[styles.doneText, { color: theme.success }]}>🎉 Semua tugas selesai!</Text>
        )}
      </View>
    );
  };

  const FilterBar = () => (
    <View style={[styles.filterBar, { backgroundColor: theme.tabBg, borderColor: theme.cardBorder }]}>
      {(['all', 'active', 'completed'] as const).map((f) => (
        <TouchableOpacity
          key={f}
          style={[styles.filterBtn, filter === f && { backgroundColor: theme.accent }]}
          onPress={() => setFilter(f)}
        >
          <Text style={[styles.filterText, { color: filter === f ? '#FFF' : theme.subtext }]}>
            {f === 'all' ? 'Semua' : f === 'active' ? 'Belum Selesai' : 'Selesai'}
          </Text>
          {f === 'all' && (
            <View style={[styles.badge, { backgroundColor: filter === f ? 'rgba(255,255,255,0.3)' : theme.accentLight }]}>
              <Text style={[styles.badgeText, { color: filter === f ? '#FFF' : theme.accent }]}>{totalCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );

  const TodoItem = ({ item }: { item: Todo }) => {
    const p = PRIORITY_CONFIG[item.priority];
    return (
      <View style={[styles.todoCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }, item.completed && styles.todoCardDone]}>
        <TouchableOpacity style={styles.checkArea} onPress={() => handleToggle(item)}>
          <View style={[styles.checkbox, { borderColor: item.completed ? theme.accent : theme.subtext }, item.completed && { backgroundColor: theme.accent }]}>
            {item.completed && <Ionicons name="checkmark" size={14} color="#FFF" />}
          </View>
        </TouchableOpacity>

        <View style={styles.todoContent}>
          <View style={styles.todoTop}>
            <Text
              style={[styles.todoTitle, { color: theme.text }, item.completed && { color: theme.subtext, textDecorationLine: 'line-through' }]}
              numberOfLines={2}
            >
              {item.title}
            </Text>
            <View style={[styles.priorityChip, { backgroundColor: p.color + '20' }]}>
              <Ionicons name={p.icon} size={10} color={p.color} />
              <Text style={[styles.priorityText, { color: p.color }]}>{p.label}</Text>
            </View>
          </View>
          {item.description ? (
            <Text style={[styles.todoDesc, { color: theme.subtext }]} numberOfLines={1}>
              {item.description}
            </Text>
          ) : null}
          <Text style={[styles.todoDate, { color: theme.subtext }]}>
            {new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
          </Text>
        </View>

        <View style={styles.actionBtns}>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.accentLight }]} onPress={() => handleEdit(item)}>
            <Ionicons name="pencil" size={15} color={theme.accent} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#FF4B4B20' }]} onPress={() => handleDelete(item.id)}>
            <Ionicons name="trash" size={15} color={theme.danger} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={theme.bg} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.bg }]}>
        <View>
          <Text style={[styles.headerGreet, { color: theme.subtext }]}>Halo! 👋</Text>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Todo List</Text>
        </View>
        <TouchableOpacity style={[styles.addBtn, { backgroundColor: theme.accent }]} onPress={handleAdd}>
          <Ionicons name="add" size={26} color="#FFF" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <TodoItem item={item} />}
        ListHeaderComponent={
          <>
            <ProgressBar />
            <FilterBar />
            {filtered.length === 0 && (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyIcon}>📋</Text>
                <Text style={[styles.emptyTitle, { color: theme.text }]}>Belum ada todo</Text>
                <Text style={[styles.emptyDesc, { color: theme.subtext }]}>
                  {filter === 'completed' ? 'Belum ada yang selesai' : 'Tekan + untuk tambah todo baru'}
                </Text>
              </View>
            )}
          </>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 50 : 60,
    paddingBottom: 16,
  },
  headerGreet: { fontSize: 14, fontWeight: '500' },
  headerTitle: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5 },
  addBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  listContent: { paddingHorizontal: 20, paddingBottom: 40 },

  // Progress Card
  progressCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 },
  progressTitle: { fontSize: 16, fontWeight: '700', marginBottom: 2 },
  progressSub: { fontSize: 13, fontWeight: '400' },
  progressBadge: { borderRadius: 12, paddingHorizontal: 12, paddingVertical: 6 },
  progressPct: { fontSize: 18, fontWeight: '800' },
  progressTrack: { height: 10, borderRadius: 10, overflow: 'hidden' },
  progressFill: { height: 10, borderRadius: 10 },
  doneText: { fontSize: 13, fontWeight: '600', marginTop: 10, textAlign: 'center' },

  // Filter Bar
  filterBar: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 4,
    marginBottom: 16,
    borderWidth: 1,
  },
  filterBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  filterText: { fontSize: 13, fontWeight: '600' },
  badge: { borderRadius: 10, paddingHorizontal: 7, paddingVertical: 2 },
  badgeText: { fontSize: 11, fontWeight: '700' },

  // Todo Card
  todoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  todoCardDone: { opacity: 0.7 },
  checkArea: { padding: 4, marginRight: 12 },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  todoContent: { flex: 1 },
  todoTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 },
  todoTitle: { flex: 1, fontSize: 15, fontWeight: '600', lineHeight: 20 },
  priorityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  priorityText: { fontSize: 10, fontWeight: '700' },
  todoDesc: { fontSize: 13, marginTop: 3 },
  todoDate: { fontSize: 11, marginTop: 4 },
  actionBtns: { flexDirection: 'column', gap: 6, marginLeft: 10 },
  actionBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Empty State
  emptyContainer: { alignItems: 'center', paddingVertical: 60 },
  emptyIcon: { fontSize: 60, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  emptyDesc: { fontSize: 14, textAlign: 'center' },
});
