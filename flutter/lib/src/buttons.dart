import 'package:flutter/material.dart';

import 'display.dart';
import 'glass.dart';
import 'icon.dart';
import 'icon_data.dart';
import 'theme.dart';

enum VeluneButtonVariant { glass, primary, danger, ghost, outline, accent }

class VeluneButton extends StatelessWidget {
  const VeluneButton({
    super.key,
    required this.label,
    required this.onPressed,
    this.variant = VeluneButtonVariant.glass,
    this.size = VeluneSize.md,
    this.icon,
    this.loading = false,
    this.fullWidth = false,
  });

  final String label;

  /// `null` disables the button.
  final VoidCallback? onPressed;
  final VeluneButtonVariant variant;
  final VeluneSize size;
  final VeluneIconData? icon;
  final bool loading;
  final bool fullWidth;

  @override
  Widget build(BuildContext context) {
    final enabled = onPressed != null && !loading;
    final ink = _ink(context, variant);
    return VelunePressable(
      onPressed: enabled ? onPressed : null,
      child: Opacity(
        opacity: enabled ? 1 : 0.5,
        child: _Surface(
          variant: variant,
          child: SizedBox(
            height: size.height,
            width: fullWidth ? double.infinity : null,
            child: Padding(
              padding: EdgeInsets.symmetric(horizontal: size.padding),
              child: Row(
                mainAxisSize: fullWidth ? MainAxisSize.max : MainAxisSize.min,
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  if (loading) ...[VeluneSpinner(size: 14, color: ink), const SizedBox(width: 8)]
                  else if (icon != null) ...[VeluneIcon(icon!, color: ink), const SizedBox(width: 8)],
                  Flexible(
                    child: Text(label,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(color: ink, fontSize: size.font, fontWeight: FontWeight.w600)),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// A round button with only an icon; [label] is what screen readers hear.
class VeluneIconButton extends StatelessWidget {
  const VeluneIconButton({
    super.key,
    required this.icon,
    required this.label,
    required this.onPressed,
    this.variant = VeluneButtonVariant.glass,
    this.size = VeluneSize.md,
  });

  final VeluneIconData icon;
  final String label;
  final VoidCallback? onPressed;
  final VeluneButtonVariant variant;
  final VeluneSize size;

  @override
  Widget build(BuildContext context) => Tooltip(
        message: label,
        excludeFromSemantics: true,
        child: VelunePressable(
          onPressed: onPressed,
          label: label,
          child: Opacity(
            opacity: onPressed == null ? 0.5 : 1,
            child: _Surface(
              variant: variant,
              child: SizedBox.square(dimension: size.height, child: Center(child: VeluneIcon(icon, color: _ink(context, variant)))),
            ),
          ),
        ),
      );
}

Color _ink(BuildContext context, VeluneButtonVariant variant) {
  final colors = context.velune;
  return switch (variant) {
    VeluneButtonVariant.primary || VeluneButtonVariant.accent => colors.onAccent,
    VeluneButtonVariant.danger => colors.danger,
    _ => colors.text,
  };
}

class _Surface extends StatelessWidget {
  const _Surface({required this.variant, required this.child});

  final VeluneButtonVariant variant;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    return switch (variant) {
      VeluneButtonVariant.ghost => child,
      VeluneButtonVariant.outline => DecoratedBox(
          decoration: ShapeDecoration(shape: StadiumBorder(side: BorderSide(color: colors.text.withValues(alpha: 0.35)))),
          child: child),
      VeluneButtonVariant.primary => VeluneGlass(radius: 99, gradient: LinearGradient(colors: [colors.accent, colors.accent2]), child: child),
      VeluneButtonVariant.accent => VeluneGlass(radius: 99, color: colors.accent, child: child),
      _ => VeluneGlass(radius: 99, child: child),
    };
  }
}
