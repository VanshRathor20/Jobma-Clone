import { StyleSheet } from 'react-native';
import { Colors, DarkColors } from './colors';
import { Typography } from './typography';

export const GlobalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.n100,
  },
  card: {
    backgroundColor: Colors.white,
    borderColor: Colors.n300,
    borderWidth: 1,
  },
  heading: {
    color: Colors.n800,
  },
  bodyText: {
    color: Colors.n700,
  },
  secondaryText: {
    color: Colors.n600,
  },
  primaryButton: {
    backgroundColor: Colors.green,
  },
  primaryButtonText: {
    color: Colors.white,
  },
  display: {
    ...Typography.display,
    color: Colors.n900,
  },
  h1: {
    ...Typography.h1,
    color: Colors.n800,
  },
  h2: {
    ...Typography.h2,
    color: Colors.n800,
  },
  h3: {
    ...Typography.h3,
    color: Colors.n800,
  },
  h4: {
    ...Typography.h4,
    color: Colors.n800,
  },
  bodyLg: {
    ...Typography.bodyLg,
    color: Colors.n700,
  },
  body: {
    ...Typography.body,
    color: Colors.n700,
  },
  bodySm: {
    ...Typography.bodySm,
    color: Colors.n700,
  },
  caption: {
    ...Typography.caption,
    color: Colors.n600,
  },
  label: {
    ...Typography.label,
    color: Colors.n900,
  },
});

export const DarkGlobalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: DarkColors.n100,
  },
  card: {
    backgroundColor: DarkColors.white,
    borderColor: DarkColors.n300,
    borderWidth: 1,
  },
  heading: {
    color: DarkColors.n800,
  },
  bodyText: {
    color: DarkColors.n700,
  },
  secondaryText: {
    color: DarkColors.n600,
  },
  primaryButton: {
    backgroundColor: DarkColors.green,
  },
  primaryButtonText: {
    color: '#FFFFFF',
  },
  display: {
    ...Typography.display,
    color: DarkColors.n900,
  },
  h1: {
    ...Typography.h1,
    color: DarkColors.n800,
  },
  h2: {
    ...Typography.h2,
    color: DarkColors.n800,
  },
  h3: {
    ...Typography.h3,
    color: DarkColors.n800,
  },
  h4: {
    ...Typography.h4,
    color: DarkColors.n800,
  },
  bodyLg: {
    ...Typography.bodyLg,
    color: DarkColors.n700,
  },
  body: {
    ...Typography.body,
    color: DarkColors.n700,
  },
  bodySm: {
    ...Typography.bodySm,
    color: DarkColors.n700,
  },
  caption: {
    ...Typography.caption,
    color: DarkColors.n600,
  },
  label: {
    ...Typography.label,
    color: DarkColors.n900,
  },
});
