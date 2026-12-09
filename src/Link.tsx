import { Linking, Platform, Pressable, Text, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';

// A real <a href> on the web (so links can be opened in a new tab, copied and indexed),
// and Linking.openURL on iOS / Android.

type Props = {
  href: string;
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
};

export function TextLink({ href, children, style }: Props) {
  if (Platform.OS === 'web') {
    const webProps = { href, hrefAttrs: { target: '_blank', rel: 'noopener noreferrer' } } as object;
    return (
      <Text role="link" style={style} {...webProps}>
        {children}
      </Text>
    );
  }
  return (
    <Text accessibilityRole="link" style={style} onPress={() => Linking.openURL(href)}>
      {children}
    </Text>
  );
}

export function ButtonLink({
  href,
  children,
  style,
  textStyle,
}: Props & { textStyle?: StyleProp<TextStyle>; style?: StyleProp<ViewStyle> }) {
  if (Platform.OS === 'web') {
    const webProps = { href, hrefAttrs: { target: '_blank', rel: 'noopener noreferrer' } } as object;
    return (
      <Text role="link" style={[style as StyleProp<TextStyle>, textStyle]} {...webProps}>
        {children}
      </Text>
    );
  }
  return (
    <Pressable accessibilityRole="link" style={style} onPress={() => Linking.openURL(href)}>
      <Text style={textStyle}>{children}</Text>
    </Pressable>
  );
}
