import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function RegisterScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const theme = {
    bg: isDark ? '#0F0F1A' : '#F5F5FF',
    card: isDark ? '#1C1C2E' : '#FFFFFF',
    cardBorder: isDark ? '#2C2C3E' : '#E8E8F0',
    text: isDark ? '#FFFFFF' : '#1A1A2E',
    subtext: isDark ? '#8E8EA0' : '#6B6B80',
    input: isDark ? '#2C2C3E' : '#F5F5FF',
    inputBorder: isDark ? '#3B3B4D' : '#E1E1F0',
    accent: '#6C63FF',
    accentLight: isDark ? '#2B294C' : '#EEEDFF',
    placeholder: isDark ? '#8A8A9D' : '#A5A5B7',
  };

  function handleRegister() {
    if (!fullName.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      Alert.alert('Oops!', 'Semua field harus diisi terlebih dahulu.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Oops!', 'Konfirmasi password tidak cocok.');
      return;
    }

    Alert.alert('Berhasil!', 'Akun berhasil dibuat. Silakan masuk.');
    router.replace('/login');
  }

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: theme.bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoWrap}>
          <View style={[styles.iconCircle, { backgroundColor: theme.accentLight }]}>
            <Ionicons name="person-add" size={30} color={theme.accent} />
          </View>
          <Text style={[styles.title, { color: theme.text }]}>Buat Akun</Text>
          <Text style={[styles.subtitle, { color: theme.subtext }]}>Mulai kelola todo Anda dengan mudah</Text>
        </View>

        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Daftar</Text>

          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: theme.subtext }]}>Nama Lengkap</Text>
            <View style={[styles.inputWrap, { backgroundColor: theme.input, borderColor: theme.inputBorder }]}>
              <Ionicons name="person-outline" size={18} color={theme.placeholder} />
              <TextInput
                style={[styles.input, { color: theme.text }]}
                value={fullName}
                onChangeText={setFullName}
                placeholder="Nama lengkap"
                placeholderTextColor={theme.placeholder}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: theme.subtext }]}>Email</Text>
            <View style={[styles.inputWrap, { backgroundColor: theme.input, borderColor: theme.inputBorder }]}>
              <Ionicons name="mail-outline" size={18} color={theme.placeholder} />
              <TextInput
                style={[styles.input, { color: theme.text }]}
                value={email}
                onChangeText={setEmail}
                placeholder="contoh@email.com"
                placeholderTextColor={theme.placeholder}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: theme.subtext }]}>Password</Text>
            <View style={[styles.inputWrap, { backgroundColor: theme.input, borderColor: theme.inputBorder }]}>
              <Ionicons name="lock-closed-outline" size={18} color={theme.placeholder} />
              <TextInput
                style={[styles.input, { color: theme.text }]}
                value={password}
                onChangeText={setPassword}
                placeholder="Buat password"
                placeholderTextColor={theme.placeholder}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword((prev) => !prev)}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={18}
                  color={theme.placeholder}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: theme.subtext }]}>Konfirmasi Password</Text>
            <View style={[styles.inputWrap, { backgroundColor: theme.input, borderColor: theme.inputBorder }]}>
              <Ionicons name="shield-checkmark-outline" size={18} color={theme.placeholder} />
              <TextInput
                style={[styles.input, { color: theme.text }]}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Ulangi password"
                placeholderTextColor={theme.placeholder}
                secureTextEntry={!showPassword}
              />
            </View>
          </View>

          <TouchableOpacity style={[styles.primaryButton, { backgroundColor: theme.accent }]} onPress={handleRegister}>
            <Text style={styles.primaryButtonText}>Daftar</Text>
          </TouchableOpacity>

          <View style={styles.footerRow}>
            <Text style={[styles.footerText, { color: theme.subtext }]}>Sudah punya akun?</Text>
            <Link href="/login" asChild>
              <TouchableOpacity>
                <Text style={[styles.linkText, { color: theme.accent }]}>Masuk</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  logoWrap: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    marginTop: 6,
    textAlign: 'center',
  },
  card: {
    borderRadius: 28,
    borderWidth: 1,
    padding: 22,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 8,
  },
  cardTitle: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 18,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    minHeight: 52,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 14,
  },
  primaryButton: {
    marginTop: 8,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    gap: 6,
  },
  footerText: {
    fontSize: 14,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
