
import React, { useState } from 'react';
import * as Clipboard from 'expo-clipboard';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Configurable backend API address.
// Defaults to the Android emulator's host address.
const API =
  process.env.EXPO_PUBLIC_API_URL ||
  'http://10.0.2.2:5000';

// Password analysis response from C# API
// Password analysis response from C# API
type AnalysisResult = {
  strength: string;
  suggestion: string;
  score: number;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
};

export default function App() {
  const [tab, setTab] = useState<'analyze' | 'generate'>('analyze');
  const [password, setPassword] = useState('');
  const [generated, setGenerated] = useState('');
  const [length, setLength] = useState(16);
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Analyze password using the C# backend
  async function analyzePassword() {
    setError('');
    setResult(null);

    if (!password) {
      setError('Please enter a test password.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API}/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        throw new Error('Analysis request failed.');
      }

      const data: AnalysisResult = await response.json();

      setResult(data);
    } catch {
      setError(
        'Cannot analyze password. Check your C# API connection.'
      );
    } finally {
      setLoading(false);
    }
  }

  // Generate a secure password using the C# backend
  async function generatePassword() {
    setLoading(true);
    setError('');
    setCopied(false);
    setGenerated('');

    try {
      const response = await fetch(
        `${API}/generate?length=${length}`
      );

      if (!response.ok) {
        throw new Error('Password generation failed.');
      }

      const data: { password: string } =
        await response.json();

      setGenerated(data.password);
    } catch {
      setError(
        'Cannot generate password. Check your C# API connection.'
      );
    } finally {
      setLoading(false);
    }
  }

  // Copy generated password to clipboard
  async function copyPassword() {
    if (!generated) {
      setError('Generate a password first.');
      return;
    }

    try {
      await Clipboard.setStringAsync(generated);
      setCopied(true);
      setError('');
    } catch {
      setCopied(false);
      setError('Could not copy the password.');
    }
  }

  // Adjust password length between 12 and 32
  function changeLength(value: number) {
    setLength(Math.max(12, Math.min(32, value)));
    setGenerated('');
    setCopied(false);
    setError('');
  }

  // Clear analyzer input and previous results
  function clearPassword() {
    setPassword('');
    setResult(null);
    setError('');
    setVisible(false);
  }

  // Determine password strength color
  const strengthColor =
    result?.strength === 'Weak'
      ? '#f87171'
      : result?.strength === 'Moderate'
      ? '#fbbf24'
      : '#4ade80';

  // Character requirement results
  const checks: [string, boolean][] = result
    ? [
        ['Uppercase letters', result.hasUppercase],
        ['Lowercase letters', result.hasLowercase],
        ['Numbers', result.hasNumber],
        ['Special characters', result.hasSpecial],
      ]
    : [];

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.content}>

          {/* Application branding */}
          <View style={styles.brandRow}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>TP</Text>
            </View>

            <View style={styles.brandContent}>
              <Text style={styles.brand}>
                Tonzie{' '}
                <Text style={styles.brandAccent}>
                  PassGuard
                </Text>
              </Text>

              <Text style={styles.brandSubtitle}>
                PASSWORD SECURITY ANALYZER
              </Text>
            </View>
          </View>

          <Text style={styles.tagline}>
            Analyze. Generate. Protect.
          </Text>

          {/* Navigation tabs */}
          <View style={styles.tabs}>
            {(['analyze', 'generate'] as const).map(
              (item) => (
                <TouchableOpacity
                  key={item}
                  disabled={loading}
                  accessibilityRole="tab"
                  accessibilityState={{
                    selected: tab === item,
                  }}
                  onPress={() => {
                    setTab(item);
                    setError('');
                  }}
                  style={[
                    styles.tab,
                    tab === item && styles.activeTab,
                  ]}
                >
                  <Text
                    style={[
                      styles.tabText,
                      tab === item && styles.activeText,
                    ]}
                  >
                    {item === 'analyze'
                      ? 'Analyze'
                      : 'Generate'}
                  </Text>
                </TouchableOpacity>
              )
            )}
          </View>

          {/* PASSWORD ANALYZER SCREEN */}
          {tab === 'analyze' ? (
            <>
              <Text style={styles.heading}>
                Analyze Password
              </Text>

              <Text style={styles.description}>
                Evaluate your password strength and
                discover ways to improve it.
              </Text>

              <View style={styles.card}>
                <Text style={styles.label}>
                  Enter Test Password
                </Text>

                <View style={styles.inputRow}>
                  <TextInput
                    style={styles.input}
                    value={password}
                    editable={!loading}
                    secureTextEntry={!visible}
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholder="Enter a test password"
                    placeholderTextColor="#94a3b8"
                    onChangeText={(value) => {
                      setPassword(value);
                      setResult(null);
                      setError('');
                    }}
                  />

                  <TouchableOpacity
                    onPress={() =>
                      setVisible(!visible)
                    }
                  >
                    <Text style={styles.link}>
                      {visible ? 'Hide' : 'Show'}
                    </Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  disabled={loading}
                  onPress={clearPassword}
                >
                  <Text style={styles.clear}>
                    Clear password
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  disabled={loading}
                  style={[
                    styles.button,
                    loading && styles.disabled,
                  ]}
                  onPress={analyzePassword}
                >
                  {loading ? (
                    <ActivityIndicator color="#ffffff" />
                  ) : (
                    <Text style={styles.buttonText}>
                      Analyze Password
                    </Text>
                  )}
                </TouchableOpacity>
              </View>

              {/* Password analysis results */}
              {result && (
                <View style={styles.card}>
                  <Text style={styles.eyebrow}>
                    PASSWORD STRENGTH SCORE
                  </Text>

                  <View style={styles.between}>
                    <Text
                      style={[
                        styles.score,
                        { color: strengthColor },
                      ]}
                    >
                      {result.score}

                      <Text style={styles.outOf}>
                        {' '}/ 100
                      </Text>
                    </Text>

                    <Text
                      style={[
                        styles.strength,
                        { color: strengthColor },
                      ]}
                    >
                      {result.strength}
                    </Text>
                  </View>

                  {/* Dynamic strength meter */}
                  <View style={styles.track}>
                    <View
                      style={[
                        styles.fill,
                        {
                          backgroundColor:
                            strengthColor,
                          width: `${Math.max(
                            0,
                            Math.min(100, result.score)
                          )}%`,
                        },
                      ]}
                    />
                  </View>

                  <Text style={styles.section}>
                    Security Checks
                  </Text>

                  {checks.map(([label, passed]) => (
                    <View
                      key={label}
                      style={styles.check}
                    >
                      <Text
                        style={{
                          color: passed
                            ? '#4ade80'
                            : '#f87171',
                          fontWeight: 'bold',
                          fontSize: 18,
                        }}
                      >
                        {passed ? '✓' : '✕'}
                      </Text>

                      <Text style={styles.body}>
                        {label}
                      </Text>
                    </View>
                  ))}

                  {/* Password recommendations */}
                  <View style={styles.note}>
                    <Text style={styles.label}>
                      Security Recommendation
                    </Text>

                    <Text style={styles.body}>
                      {result.suggestion}
                    </Text>
                  </View>

                  <Text style={styles.small}>
                    This score is a heuristic, not a
                    guarantee of password security.
                  </Text>
                </View>
              )}
            </>
          ) : (
            <>
              {/* PASSWORD GENERATOR SCREEN */}
              <Text style={styles.heading}>
                Generate Password
              </Text>

              <Text style={styles.description}>
                Create a cryptographically secure
                random password.
              </Text>

              <View style={styles.card}>
                <Text style={styles.label}>
                  Password Length
                </Text>

                {/* Password length controls */}
                <View style={styles.between}>
                  <TouchableOpacity
                    disabled={loading || length === 12}
                    style={styles.step}
                    onPress={() =>
                      changeLength(length - 1)
                    }
                  >
                    <Text style={styles.stepText}>
                      −
                    </Text>
                  </TouchableOpacity>

                  <Text style={styles.score}>
                    {length}
                  </Text>

                  <TouchableOpacity
                    disabled={loading || length === 32}
                    style={styles.step}
                    onPress={() =>
                      changeLength(length + 1)
                    }
                  >
                    <Text style={styles.stepText}>
                      +
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* Length indicator */}
                <View style={styles.track}>
                  <View
                    style={[
                      styles.fill,
                      {
                        backgroundColor: '#38bdf8',
                        width: `${
                          ((length - 12) / 20) * 100
                        }%`,
                      },
                    ]}
                  />
                </View>

                <View style={styles.between}>
                  <Text style={styles.small}>
                    12 characters
                  </Text>

                  <Text style={styles.small}>
                    32 characters
                  </Text>
                </View>

                {/* Quick length presets */}
                <View style={styles.presets}>
                  {[12, 16, 20, 24, 32].map(
                    (number) => (
                      <TouchableOpacity
                        key={number}
                        disabled={loading}
                        onPress={() =>
                          changeLength(number)
                        }
                        style={[
                          styles.preset,
                          length === number &&
                            styles.selected,
                        ]}
                      >
                        <Text style={styles.body}>
                          {number}
                        </Text>
                      </TouchableOpacity>
                    )
                  )}
                </View>

                <Text style={styles.section}>
                  Included Character Types
                </Text>

                {[
                  'Uppercase letters',
                  'Lowercase letters',
                  'Numbers',
                  'Special characters',
                ].map((label) => (
                  <View
                    key={label}
                    style={styles.check}
                  >
                    <Text style={styles.green}>
                      ✓
                    </Text>

                    <Text style={styles.body}>
                      {label}
                    </Text>
                  </View>
                ))}

                <TouchableOpacity
                  disabled={loading}
                  style={[
                    styles.button,
                    loading && styles.disabled,
                  ]}
                  onPress={generatePassword}
                >
                  {loading ? (
                    <ActivityIndicator color="#ffffff" />
                  ) : (
                    <Text style={styles.buttonText}>
                      Generate Secure Password
                    </Text>
                  )}
                </TouchableOpacity>
              </View>

              {/* Generated password output */}
              {!!generated && (
                <View style={styles.card}>
                  <Text style={styles.eyebrow}>
                    GENERATED PASSWORD
                  </Text>

                  <Text
                    selectable
                    style={styles.generated}
                  >
                    {generated}
                  </Text>

                  {/* Copy password */}
                  <TouchableOpacity
                    style={styles.secondary}
                    onPress={copyPassword}
                  >
                    <Text style={styles.link}>
                      {copied
                        ? '✓ Password Copied!'
                        : 'Copy Password'}
                    </Text>
                  </TouchableOpacity>

                  {/* Transfer password to analyzer */}
                  <TouchableOpacity
                    style={styles.secondary}
                    onPress={() => {
                      setPassword(generated);
                      setResult(null);
                      setVisible(false);
                      setError('');
                      setTab('analyze');
                    }}
                  >
                    <Text style={styles.link}>
                      Analyze This Password
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </>
          )}

          {/* API and validation error messages */}
          {!!error && (
            <View style={styles.errorBox}>
              <Text
                accessibilityLiveRegion="polite"
                style={styles.error}
              >
                {error}
              </Text>
            </View>
          )}

          {/* Development security notice */}
          <View style={styles.note}>
            <Text style={styles.label}>
              Security Notice
            </Text>

            <Text style={styles.small}>
              Use fictional test passwords only.
              This development application sends
              requests to a local HTTP API.
            </Text>
          </View>

          {/* Application footer */}
          <View style={styles.footerContainer}>
            <Text style={styles.footerBrand}>
              Tonzie PassGuard
            </Text>

            <Text style={styles.footer}>
              Analyze. Generate. Protect.
            </Text>

            <Text style={styles.footer}>
              React Native • C# ASP.NET Core
            </Text>

            <Text style={styles.footer}>
              Version 1.0.0
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// Application styling
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0b1220',
  },

  scroll: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 65 : 55,
    paddingBottom: 32,
    alignItems: 'center',
  },

  content: {
    width: '100%',
    maxWidth: 520,
    gap: 16,
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  brandContent: {
    flex: 1,
  },

  logo: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: '#164e63',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#38bdf8',
  },

  logoText: {
    color: '#67e8f9',
    fontSize: 21,
    fontWeight: 'bold',
  },

  brand: {
    color: '#f8fafc',
    fontSize: 25,
    fontWeight: 'bold',
  },

  brandAccent: {
    color: '#38bdf8',
  },

  brandSubtitle: {
    color: '#94a3b8',
    fontSize: 10,
    letterSpacing: 1,
    marginTop: 4,
  },

  tagline: {
    color: '#94a3b8',
    fontSize: 13,
    letterSpacing: 1.2,
    marginBottom: 8,
  },

  tabs: {
    flexDirection: 'row',
    backgroundColor: '#142235',
    borderRadius: 14,
    padding: 5,
    gap: 5,
  },

  tab: {
    flex: 1,
    alignItems: 'center',
    padding: 13,
    borderRadius: 10,
  },

  activeTab: {
    backgroundColor: '#164e63',
  },

  tabText: {
    color: '#94a3b8',
    fontSize: 15,
    fontWeight: '600',
  },

  activeText: {
    color: '#67e8f9',
  },

  heading: {
    color: '#f8fafc',
    fontSize: 26,
    fontWeight: 'bold',
  },

  description: {
    color: '#94a3b8',
    fontSize: 14,
    lineHeight: 21,
    marginTop: -8,
  },

  card: {
    backgroundColor: '#142235',
    borderColor: '#29384e',
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    gap: 14,
  },

  label: {
    color: '#f1f5f9',
    fontSize: 15,
    fontWeight: '600',
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#34465e',
    borderRadius: 12,
    paddingHorizontal: 12,
  },

  input: {
    flex: 1,
    minWidth: 0,
    color: '#ffffff',
    fontSize: 16,
    paddingVertical: 15,
  },

  link: {
    color: '#67e8f9',
    fontWeight: '600',
    padding: 4,
  },

  clear: {
    color: '#94a3b8',
    textAlign: 'right',
    fontSize: 13,
  },

  button: {
    backgroundColor: '#0369a1',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  disabled: {
    opacity: 0.6,
  },

  eyebrow: {
    color: '#94a3b8',
    fontSize: 11,
    letterSpacing: 1.2,
    fontWeight: '600',
  },

  between: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },

  score: {
    color: '#f8fafc',
    fontSize: 38,
    fontWeight: 'bold',
  },

  outOf: {
    color: '#94a3b8',
    fontSize: 16,
  },

  strength: {
    fontSize: 19,
    fontWeight: 'bold',
  },

  track: {
    height: 9,
    borderRadius: 8,
    backgroundColor: '#334155',
    overflow: 'hidden',
  },

  fill: {
    height: '100%',
    borderRadius: 8,
  },

  section: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },

  check: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  body: {
    color: '#cbd5e1',
    fontSize: 14,
    lineHeight: 21,
  },

  note: {
    backgroundColor: '#101c2d',
    borderRadius: 12,
    padding: 14,
    gap: 7,
  },

  small: {
    color: '#94a3b8',
    fontSize: 12,
    lineHeight: 18,
  },

  step: {
    backgroundColor: '#26374c',
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  stepText: {
    color: '#67e8f9',
    fontSize: 26,
  },

  presets: {
    flexDirection: 'row',
    gap: 6,
  },

  preset: {
    flex: 1,
    backgroundColor: '#26374c',
    borderRadius: 8,
    alignItems: 'center',
    paddingVertical: 10,
  },

  selected: {
    backgroundColor: '#164e63',
    borderWidth: 1,
    borderColor: '#38bdf8',
  },

  green: {
    color: '#4ade80',
    fontWeight: 'bold',
    fontSize: 18,
  },

  generated: {
    color: '#86efac',
    fontSize: 19,
    fontWeight: '600',
    lineHeight: 30,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Menlo'
        : 'monospace',
  },

  secondary: {
    borderWidth: 1,
    borderColor: '#34465e',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },

  errorBox: {
    backgroundColor: '#381c29',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#7f1d1d',
  },

  error: {
    color: '#fca5a5',
    lineHeight: 21,
  },

  footerContainer: {
    alignItems: 'center',
    gap: 6,
    paddingVertical: 15,
  },

  footerBrand: {
    color: '#38bdf8',
    fontSize: 16,
    fontWeight: 'bold',
  },

  footer: {
    color: '#94a3b8',
    fontSize: 12,
    textAlign: 'center',
  },
});
