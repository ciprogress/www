import { ArchivoNarrow_600SemiBold, ArchivoNarrow_700Bold } from '@expo-google-fonts/archivo-narrow';
import {
  SourceSerif4_400Regular,
  SourceSerif4_400Regular_Italic,
  SourceSerif4_600SemiBold,
} from '@expo-google-fonts/source-serif-4';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { Image, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { AirmailBand, AirmailEnvelope } from './src/Airmail';
import { approach, campaigns, footer, goals, hero, join, letter, links, name, org, why } from './src/content';
import { ButtonLink, TextLink } from './src/Link';
import { fonts, palette } from './src/theme';

export default function App() {
  const [loaded] = useFonts({
    ArchivoNarrow_600SemiBold,
    ArchivoNarrow_700Bold,
    SourceSerif4_400Regular,
    SourceSerif4_400Regular_Italic,
    SourceSerif4_600SemiBold,
  });
  const { width } = useWindowDimensions();
  const wide = width >= 860;
  const mid = width >= 600;

  if (!loaded) return <View style={styles.root} />;

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <AirmailBand />

        <View style={[styles.wrap, styles.header]}>
          <Image
            source={require('./assets/logo-lockup.png')}
            accessibilityLabel={org.name}
            resizeMode="contain"
            style={{ width: mid ? 300 : 230, height: (mid ? 300 : 230) / 4.61 }}
          />
        </View>

        {/* Hero */}
        <View style={[styles.wrap, styles.hero]}>
          <Text
            accessibilityRole="header"
            style={[styles.heroTitle, { fontSize: wide ? 80 : mid ? 60 : 46, lineHeight: wide ? 82 : mid ? 62 : 47 }]}
          >
            {hero.headline.join('\n')}
          </Text>
          <Text style={[styles.heroIntro, { fontSize: mid ? 22 : 19, lineHeight: mid ? 34 : 30 }]}>{hero.intro}</Text>
          <ButtonLink href={links.discord} style={styles.button} textStyle={styles.buttonText}>
            {join.button}
          </ButtonLink>
          <Text style={styles.status}>{hero.status}</Text>
        </View>

        {/* Campaigns */}
        <View style={styles.sky}>
          <View style={[styles.wrap, styles.section]}>
            <Text accessibilityRole="header" style={styles.h2}>
              What we’re fighting
            </Text>
            <View>
              {campaigns.map((c, i) => (
                <View
                  key={c.name}
                  style={[styles.campaign, wide && styles.campaignWide, i > 0 && styles.campaignRule]}
                >
                  <View style={wide ? styles.campaignHead : undefined}>
                    <Text style={styles.campaignName}>{c.name}</Text>
                    <Text style={styles.campaignScope}>{c.scope}</Text>
                    {'link' in c && c.link ? (
                      <TextLink href={c.link.href} style={styles.campaignLink}>
                        {c.link.label}
                      </TextLink>
                    ) : null}
                  </View>
                  <Text style={[styles.body, wide && styles.campaignBody]}>{c.body}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Why we exist */}
        <View style={[styles.wrap, styles.section, wide && styles.split]}>
          <Text accessibilityRole="header" style={[styles.h2, wide && styles.splitHead]}>
            Why we exist
          </Text>
          <View style={wide ? styles.splitBody : undefined}>
            {why.map((p) => (
              <Text key={p.slice(0, 20)} style={styles.prose}>
                {p}
              </Text>
            ))}
            <Text style={styles.h3}>{name.title}</Text>
            <Text style={styles.prose}>{name.body}</Text>
          </View>
        </View>

        {/* Goals */}
        <View style={[styles.wrap, styles.sectionTight]}>
          <Text accessibilityRole="header" style={styles.h2}>
            What we’re working toward
          </Text>
          <View style={styles.goals}>
            {goals.map((g) => (
              <View key={g} style={styles.goal}>
                <View style={styles.goalMark} />
                <Text style={[styles.goalText, { fontSize: mid ? 26 : 21, lineHeight: mid ? 36 : 30 }]}>{g}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Approach */}
        <View style={[styles.wrap, styles.section]}>
          <Text accessibilityRole="header" style={styles.h2}>
            How we’ll get there
          </Text>
          <View style={[styles.approach, wide && styles.approachWide]}>
            {approach.map((a) => (
              <View key={a.title} style={wide ? styles.approachCol : styles.approachItem}>
                <Text style={styles.h3}>{a.title}</Text>
                <Text style={styles.body}>{a.body}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Letter */}
        <View style={styles.sky}>
          <View style={[styles.wrap, styles.section]}>
            <Text accessibilityRole="header" style={styles.h2}>
              {letter.title}
            </Text>
            <Text style={[styles.body, styles.letterNote]}>{letter.note}</Text>

            <AirmailEnvelope style={styles.envelope}>
              <View style={[styles.letter, { padding: mid ? 52 : 24 }]}>
                <Text style={styles.letterText}>{letter.salutation}</Text>
                {letter.paragraphs.map((p) => (
                  <Text key={p.slice(0, 20)} style={styles.letterText}>
                    {p}
                  </Text>
                ))}
                <View style={styles.demands}>
                  {letter.demands.map((d, i) => (
                    <View key={d.slice(0, 20)} style={styles.demand}>
                      <Text style={styles.demandNum}>{i + 1}.</Text>
                      <Text style={[styles.letterText, styles.demandText]}>{d}</Text>
                    </View>
                  ))}
                </View>
                {letter.closing.map((p) => (
                  <Text key={p.slice(0, 20)} style={styles.letterText}>
                    {p}
                  </Text>
                ))}
                <Text style={[styles.letterText, styles.signoff]}>Sincerely,</Text>
                <Text style={styles.signature}>{letter.signature}</Text>
              </View>
            </AirmailEnvelope>
          </View>
        </View>

        {/* Join */}
        <View style={[styles.wrap, styles.section, wide && styles.split]}>
          <Text accessibilityRole="header" style={[styles.h2, wide && styles.splitHead]}>
            {join.title}
          </Text>
          <View style={wide ? styles.splitBody : undefined}>
            <Text style={styles.prose}>{join.body}</Text>
            <ButtonLink href={links.discord} style={styles.button} textStyle={styles.buttonText}>
              {join.button}
            </ButtonLink>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={[styles.wrap, styles.footerInner]}>
            <Text style={[styles.footerLine, { fontSize: mid ? 40 : 30, lineHeight: mid ? 44 : 34 }]}>
              {footer.line}
            </Text>
            <Text style={styles.footerMeta}>
              © {new Date().getFullYear()} {org.name}
            </Text>
            <View style={styles.footerLinks}>
              <TextLink href={links.discord} style={styles.footerLink}>
                Discord
              </TextLink>
              <TextLink href={links.endTheTravelBan} style={styles.footerLink}>
                endthetravelban.org
              </TextLink>
            </View>
          </View>
        </View>
        <AirmailBand />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.paper },
  scroll: { flexGrow: 1 },
  wrap: { width: '100%', maxWidth: 1120, alignSelf: 'center', paddingHorizontal: 24 },

  header: { paddingTop: 24, paddingBottom: 4 },

  hero: { paddingTop: 48, paddingBottom: 88 },
  heroTitle: { fontFamily: fonts.placard, color: palette.ink, letterSpacing: -1 },
  heroIntro: { fontFamily: fonts.serif, color: palette.graphite, marginTop: 32, maxWidth: 640 },
  status: { fontFamily: fonts.serifItalic, fontSize: 17, color: palette.greenText, marginTop: 24 },

  sky: { backgroundColor: palette.sky },
  section: { paddingVertical: 72 },
  sectionTight: { paddingTop: 8, paddingBottom: 24 },

  h2: { fontFamily: fonts.placard, fontSize: 38, lineHeight: 42, color: palette.ink, marginBottom: 28 },
  h3: { fontFamily: fonts.placardMedium, fontSize: 23, lineHeight: 28, color: palette.ink, marginBottom: 8, marginTop: 8 },
  body: { fontFamily: fonts.serif, fontSize: 18, lineHeight: 29, color: palette.graphite, maxWidth: 640 },
  prose: { fontFamily: fonts.serif, fontSize: 19, lineHeight: 32, color: palette.graphite, marginBottom: 20, maxWidth: 660 },

  campaign: { paddingVertical: 26, gap: 10 },
  campaignWide: { flexDirection: 'row', gap: 40 },
  campaignRule: { borderTopWidth: 1, borderTopColor: palette.rule },
  campaignHead: { width: 330 },
  campaignName: { fontFamily: fonts.placard, fontSize: 32, lineHeight: 36, color: palette.greenText },
  campaignScope: { fontFamily: fonts.serifItalic, fontSize: 17, color: palette.graphite, marginTop: 4 },
  campaignLink: {
    fontFamily: fonts.serif,
    fontSize: 16,
    color: palette.ink,
    textDecorationLine: 'underline',
    marginTop: 6,
    alignSelf: 'flex-start',
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: palette.ink,
    borderRadius: 4,
    paddingVertical: 14,
    paddingHorizontal: 22,
    marginTop: 28,
  },
  buttonText: { fontFamily: fonts.placard, fontSize: 19, color: palette.paper, letterSpacing: 0.3 },
  campaignBody: { flex: 1, paddingTop: 4 },

  split: { flexDirection: 'row', gap: 40 },
  splitHead: { width: 330 },
  splitBody: { flex: 1 },

  goals: { gap: 22 },
  goal: { flexDirection: 'row', gap: 18, alignItems: 'flex-start' },
  goalMark: { width: 12, height: 12, backgroundColor: palette.orange, marginTop: 13 },
  goalText: { flex: 1, fontFamily: fonts.serifBold, color: palette.ink, maxWidth: 820 },

  approach: { gap: 28 },
  approachWide: { flexDirection: 'row', gap: 48 },
  approachCol: { flex: 1 },
  approachItem: {},

  letterNote: { marginTop: -12, marginBottom: 36 },
  envelope: { maxWidth: 800, width: '100%', shadowColor: '#14213d', shadowOpacity: 0.08, shadowRadius: 24, shadowOffset: { width: 0, height: 10 } },
  letter: { gap: 18 },
  letterText: { fontFamily: fonts.serif, fontSize: 18, lineHeight: 30, color: palette.ink },
  demands: { gap: 14, paddingLeft: 4 },
  demand: { flexDirection: 'row', gap: 14 },
  demandNum: { fontFamily: fonts.serifBold, fontSize: 18, lineHeight: 30, color: palette.orange, width: 22 },
  demandText: { flex: 1 },
  signoff: { marginTop: 10 },
  signature: { fontFamily: fonts.placard, fontSize: 26, color: palette.ink, marginTop: -8 },

  footer: { backgroundColor: palette.ink },
  footerInner: { paddingVertical: 64, gap: 10 },
  footerLine: { fontFamily: fonts.placard, color: palette.paper, maxWidth: 760, marginBottom: 18 },
  footerLinks: { flexDirection: 'row', gap: 24, marginTop: 8 },
  footerLink: { fontFamily: fonts.serif, fontSize: 15, color: palette.paper, textDecorationLine: 'underline' },
  footerMeta: { fontFamily: fonts.serif, fontSize: 15, color: '#b9c4d8' },
});
