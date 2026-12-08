import { StatusBar } from 'expo-status-bar';
import { Platform, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { campaigns, goals, mission } from './src/content';

const colors = {
  navy: '#0b1f3a',
  navyDeep: '#071629',
  ink: '#10223d',
  body: '#3b4a5f',
  muted: '#6b7a90',
  paper: '#f7f5f0',
  card: '#ffffff',
  line: '#e4e0d6',
  accent: '#c8102e',
  gold: '#e8b04a',
};

export default function App() {
  const { width } = useWindowDimensions();
  const wide = width >= 820;

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <View style={[styles.container, styles.heroInner]}>
            <View style={styles.brandRow}>
              <View style={styles.mark}>
                <Text style={styles.markText}>CIP</Text>
              </View>
              <Text style={styles.brandName}>Citizens for Immigration Progress</Text>
            </View>

            <View style={styles.badge}>
              <View style={styles.badgeDot} />
              <Text style={styles.badgeText}>New website coming soon</Text>
            </View>

            <Text
              accessibilityRole="header"
              style={[styles.heroTitle, { fontSize: wide ? 56 : 36, lineHeight: wide ? 62 : 42 }]}
            >
              Americans want immigrants here.{'\n'}
              <Text style={styles.heroTitleAccent}>It’s our history and our future.</Text>
            </Text>

            <Text style={[styles.heroLead, { fontSize: wide ? 20 : 17 }]}>
              Citizens for Immigration Progress (CIP) is a pro-immigration advocacy organization. We act as a
              coalition, and are concerned with multiple forms of migration advocacy.
            </Text>
          </View>
        </View>

        <View style={[styles.container, styles.section]}>
          <Text style={styles.eyebrow}>Our goals</Text>
          <View style={[styles.grid, wide && styles.gridWide]}>
            {goals.map((goal, i) => (
              <View key={goal} style={[styles.card, wide && styles.cardWide]}>
                <Text style={styles.cardNumber}>0{i + 1}</Text>
                <Text style={styles.cardText}>{goal}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.container, styles.section]}>
          <Text style={styles.eyebrow}>Why we exist</Text>
          <View style={wide ? styles.twoCol : undefined}>
            {mission.map((paragraph) => (
              <Text key={paragraph.slice(0, 24)} style={[styles.paragraph, wide && styles.paragraphWide]}>
                {paragraph}
              </Text>
            ))}
          </View>
        </View>

        <View style={styles.campaignBand}>
          <View style={[styles.container, styles.section]}>
            <Text style={[styles.eyebrow, styles.eyebrowLight]}>Current campaigns</Text>
            <View style={[styles.grid, wide && styles.gridWide]}>
              {campaigns.map((c) => (
                <View key={c.title} style={[styles.campaign, wide && styles.cardWide]}>
                  <Text style={styles.campaignTitle}>{c.title}</Text>
                  <Text style={styles.campaignText}>{c.detail}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={[styles.container, styles.footer]}>
          <Text style={styles.footerText}>
            You do not have to be a citizen to join our cause. Our full site is on the way.
          </Text>
          <Text style={styles.footerSmall}>
            © {new Date().getFullYear()} Citizens for Immigration Progress · ciprogress.org
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const serif = Platform.select({
  web: 'Georgia, "Times New Roman", serif',
  ios: 'Georgia',
  default: 'serif',
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  scroll: { flexGrow: 1 },
  container: { width: '100%', maxWidth: 1080, alignSelf: 'center', paddingHorizontal: 24 },

  hero: { backgroundColor: colors.navy, paddingTop: 28, paddingBottom: 72 },
  heroInner: { gap: 28 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  mark: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markText: { color: '#fff', fontWeight: '800', fontSize: 15, letterSpacing: 1 },
  brandName: { color: '#fff', fontWeight: '700', fontSize: 17, flexShrink: 1 },
  badge: {
    marginTop: 36,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(232,176,74,0.45)',
    backgroundColor: 'rgba(232,176,74,0.12)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  badgeDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.gold },
  badgeText: { color: colors.gold, fontSize: 13, fontWeight: '600' },
  heroTitle: { color: '#fff', fontFamily: serif, fontWeight: '700', maxWidth: 860 },
  heroTitleAccent: { color: colors.gold },
  heroLead: { color: '#c9d3e1', lineHeight: 30, maxWidth: 680 },

  section: { paddingVertical: 56 },
  eyebrow: {
    color: colors.accent,
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    marginBottom: 20,
  },
  eyebrowLight: { color: colors.gold },

  grid: { gap: 16 },
  gridWide: { flexDirection: 'row' },
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    padding: 24,
    gap: 12,
  },
  cardWide: { flex: 1 },
  cardNumber: { color: colors.accent, fontFamily: serif, fontSize: 28, fontWeight: '700' },
  cardText: { color: colors.ink, fontSize: 17, lineHeight: 26, fontWeight: '600' },

  twoCol: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 40 },
  paragraph: { color: colors.body, fontSize: 17, lineHeight: 28, marginBottom: 18 },
  paragraphWide: { width: '47%' },

  campaignBand: { backgroundColor: colors.navyDeep },
  campaign: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    padding: 24,
    gap: 10,
    borderTopWidth: 4,
    borderTopColor: colors.accent,
  },
  campaignTitle: { color: '#fff', fontFamily: serif, fontSize: 22, fontWeight: '700' },
  campaignText: { color: '#b8c4d6', fontSize: 16, lineHeight: 24 },

  footer: { paddingVertical: 40, gap: 8 },
  footerText: { color: colors.ink, fontSize: 16, fontWeight: '600' },
  footerSmall: { color: colors.muted, fontSize: 13 },
});
