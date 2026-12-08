import { StyleSheet, View, type ViewStyle } from 'react-native';

import { palette } from './theme';

// The diagonal striped border of an airmail envelope, in the CIP logo colors.
// Drawn with plain Views so it renders the same on web, iOS and Android.

const STRIPE = 14;
const COUNT = 220;
const cycle = [palette.orange, palette.paper, palette.ink, palette.paper, palette.green, palette.paper];

function StripeField() {
  return (
    <View pointerEvents="none" style={styles.field}>
      {Array.from({ length: COUNT }, (_, i) => (
        <View key={i} style={{ width: STRIPE, backgroundColor: cycle[i % cycle.length] }} />
      ))}
    </View>
  );
}

export function AirmailBand({ height = 10 }: { height?: number }) {
  return (
    <View style={[styles.band, { height }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <StripeField />
    </View>
  );
}

export function AirmailEnvelope({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return (
    <View style={[styles.envelope, style]}>
      <View style={StyleSheet.absoluteFill} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <StripeField />
      </View>
      <View style={styles.sheet}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  band: { width: '100%', overflow: 'hidden', backgroundColor: palette.paper },
  field: {
    position: 'absolute',
    top: -1500,
    left: -1500,
    width: STRIPE * COUNT,
    height: 4000,
    flexDirection: 'row',
    transform: [{ rotate: '45deg' }],
  },
  envelope: { overflow: 'hidden', borderRadius: 4, padding: 9, backgroundColor: palette.paper },
  sheet: { backgroundColor: palette.paper, borderRadius: 2 },
});
