import 'dart:math' as math;

import 'package:flutter/material.dart';

/// The three heights every control comes in: 36, 44 and 52.
enum VeluneSize {
  sm(36, 13, 14),
  md(44, 14, 20),
  lg(52, 16, 28);

  const VeluneSize(this.height, this.font, this.padding);

  final double height;
  final double font;
  final double padding;
}

/// The colours of one mode, read with `context.velune`.
@immutable
class VeluneColors extends ThemeExtension<VeluneColors> {
  const VeluneColors({
    required this.background,
    required this.text,
    required this.muted,
    required this.accent,
    required this.accent2,
    required this.onAccent,
    required this.glass,
    required this.rim,
    required this.pop,
    required this.danger,
    required this.success,
    required this.warning,
    required this.info,
    required this.shadow,
  });

  final Color background, text, muted, accent, accent2, onAccent, glass, rim, pop, danger, success, warning, info, shadow;

  static const light = VeluneColors(
    background: Color(0xFFF7F8FC),
    text: Color(0xFF161827),
    muted: Color(0xFF454A60),
    accent: Color(0xFF22242C),
    accent2: Color(0xFF3A3D48),
    onAccent: Colors.white,
    glass: Color(0x8CFFFFFF),
    // no white edge in light mode
    rim: Colors.transparent,
    pop: Color(0xDBFFFFFF),
    danger: Color(0xFFB3261E),
    success: Color(0xFF146C43),
    warning: Color(0xFF8A5300),
    info: Color(0xFF0B57D0),
    shadow: Color(0x1F1B1F4A),
  );

  static const dark = VeluneColors(
    background: Color(0xFF10111A),
    text: Color(0xFFF5F6FC),
    muted: Color(0xFFC3C7DA),
    accent: Color(0xFFEDEEF3),
    accent2: Color(0xFFCDD0DA),
    onAccent: Color(0xFF14162A),
    glass: Color(0x9E242638),
    rim: Color(0x1FFFFFFF),
    pop: Color(0xE6242638),
    danger: Color(0xFFFFB4AB),
    success: Color(0xFF7FDBA8),
    warning: Color(0xFFFFCC7A),
    info: Color(0xFFA8C7FF),
    shadow: Color(0x40000000),
  );

  /// The same rule as the web `makeTheme`: text on the accent always reaches 4.5:1.
  VeluneColors withAccent(Color color, [Color? second]) {
    const white = Colors.white, ink = Color(0xFF14162A), night = Color(0xFF10111A);
    var pair = [color, second ?? color];
    final isDark = background.computeLuminance() < 0.5;
    Color until(Color from, Color target, bool Function(Color) ok) {
      for (var t = 0.0; t < 1; t += 0.05) {
        final mixed = Color.lerp(from, target, t)!;
        if (ok(mixed)) return mixed;
      }
      return target;
    }

    if (isDark) pair = [for (final c in pair) until(c, white, (x) => contrastRatio(x, night) >= 4.5)];
    double worst(Color on) => math.min(contrastRatio(on, pair[0]), contrastRatio(on, pair[1]));
    var on = worst(white) >= worst(ink) ? white : ink;
    if (worst(on) < 4.5) {
      pair = [for (final c in pair) until(c, Colors.black, (x) => contrastRatio(x, white) >= 4.5)];
      on = white;
    }
    return copyWith(accent: pair[0], accent2: pair[1], onAccent: on);
  }

  @override
  VeluneColors copyWith({Color? accent, Color? accent2, Color? onAccent}) => VeluneColors(
        background: background,
        text: text,
        muted: muted,
        accent: accent ?? this.accent,
        accent2: accent2 ?? this.accent2,
        onAccent: onAccent ?? this.onAccent,
        glass: glass,
        rim: rim,
        pop: pop,
        danger: danger,
        success: success,
        warning: warning,
        info: info,
        shadow: shadow,
      );

  @override
  VeluneColors lerp(VeluneColors? other, double t) {
    if (other == null) return this;
    Color mix(Color a, Color b) => Color.lerp(a, b, t)!;
    return VeluneColors(
      background: mix(background, other.background),
      text: mix(text, other.text),
      muted: mix(muted, other.muted),
      accent: mix(accent, other.accent),
      accent2: mix(accent2, other.accent2),
      onAccent: mix(onAccent, other.onAccent),
      glass: mix(glass, other.glass),
      rim: mix(rim, other.rim),
      pop: mix(pop, other.pop),
      danger: mix(danger, other.danger),
      success: mix(success, other.success),
      warning: mix(warning, other.warning),
      info: mix(info, other.info),
      shadow: mix(shadow, other.shadow),
    );
  }
}

/// WCAG contrast between two opaque colours, 1 to 21.
double contrastRatio(Color a, Color b) {
  final x = a.computeLuminance(), y = b.computeLuminance();
  return (math.max(x, y) + 0.05) / (math.min(x, y) + 0.05);
}

/// A Material theme carrying the Velune colours.
///
/// Give one to `theme` and one to `darkTheme`; the app then follows the device:
/// `MaterialApp(theme: veluneTheme(), darkTheme: veluneTheme(brightness: Brightness.dark))`.
ThemeData veluneTheme({Brightness brightness = Brightness.light, Color? accent, Color? accent2, String? fontFamily}) {
  var colors = brightness == Brightness.light ? VeluneColors.light : VeluneColors.dark;
  if (accent != null) colors = colors.withAccent(accent, accent2);
  final base = ThemeData(
    brightness: brightness,
    fontFamily: fontFamily,
    colorScheme: ColorScheme.fromSeed(seedColor: colors.accent, brightness: brightness)
        .copyWith(primary: colors.accent, onPrimary: colors.onAccent, error: colors.danger, surface: colors.background),
  );
  return base.copyWith(
    scaffoldBackgroundColor: colors.background,
    textTheme: base.textTheme.apply(bodyColor: colors.text, displayColor: colors.text),
    textSelectionTheme: TextSelectionThemeData(cursorColor: colors.accent, selectionHandleColor: colors.accent),
    extensions: [colors],
  );
}

extension VeluneContext on BuildContext {
  VeluneColors get velune {
    final theme = Theme.of(this);
    return theme.extension<VeluneColors>() ?? (theme.brightness == Brightness.dark ? VeluneColors.dark : VeluneColors.light);
  }
}

/// The overshooting curve used for presses and sliding indicators.
const veluneSpring = Cubic(0.3, 1.4, 0.5, 1);

/// [duration], or nothing when the device asks for reduced motion.
Duration veluneDuration(BuildContext context, [int milliseconds = 300]) =>
    MediaQuery.maybeDisableAnimationsOf(context) ?? false ? Duration.zero : Duration(milliseconds: milliseconds);
