import 'dart:ui';

import 'package:flutter/material.dart';

import 'theme.dart';

/// The frosted surface everything else is built on.
class VeluneGlass extends StatelessWidget {
  const VeluneGlass({
    super.key,
    required this.child,
    this.radius = 24,
    this.padding,
    this.color,
    this.gradient,
    this.blur = 16,
    this.shadow = true,
  });

  final Widget child;
  final double radius;
  final EdgeInsetsGeometry? padding;

  /// Replaces the glass tint.
  final Color? color;
  final Gradient? gradient;

  /// 0 turns the blur off, which is cheaper in long lists.
  final double blur;
  final bool shadow;

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    final round = BorderRadius.circular(radius);
    Widget body = DecoratedBox(
      decoration: BoxDecoration(
        color: gradient == null ? color ?? colors.glass : null,
        gradient: gradient,
        borderRadius: round,
        border: colors.rim == Colors.transparent ? null : Border.all(color: colors.rim),
      ),
      child: Padding(padding: padding ?? EdgeInsets.zero, child: child),
    );
    if (blur > 0) body = BackdropFilter(filter: ImageFilter.blur(sigmaX: blur, sigmaY: blur), child: body);
    final clipped = ClipRRect(borderRadius: round, child: body);
    return shadow ? CustomPaint(painter: _OutsideShadow(colors.shadow, radius), child: clipped) : clipped;
  }
}

/// A soft drop shadow that is not painted under the panel, where the glass would show it.
class _OutsideShadow extends CustomPainter {
  _OutsideShadow(this.color, this.radius);

  final Color color;
  final double radius;

  @override
  void paint(Canvas canvas, Size size) {
    // the same clamp ClipRRect applies to a pill radius
    final shape = RRect.fromRectAndRadius(Offset.zero & size, Radius.circular(radius)).scaleRadii();
    canvas.save();
    canvas.clipPath(Path()
      ..fillType = PathFillType.evenOdd
      ..addRect((Offset.zero & size).inflate(48))
      ..addRRect(shape));
    canvas.drawRRect(
      shape.shift(const Offset(0, 8)),
      Paint()
        ..color = color
        ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 12),
    );
    canvas.restore();
  }

  @override
  bool shouldRepaint(_OutsideShadow old) => old.color != color || old.radius != radius;
}

/// A glass panel with comfortable padding; tappable when [onTap] is given.
class VeluneCard extends StatelessWidget {
  const VeluneCard({super.key, required this.child, this.padding = const EdgeInsets.all(20), this.onTap, this.blur = 16});

  final Widget child;
  final EdgeInsetsGeometry padding;
  final VoidCallback? onTap;
  final double blur;

  @override
  Widget build(BuildContext context) {
    final card = VeluneGlass(blur: blur, padding: padding, child: child);
    if (onTap == null) return card;
    return VelunePressable(onPressed: onTap, radius: 24, child: card);
  }
}

/// Shrinks a little while pressed, and works with the keyboard and screen readers.
class VelunePressable extends StatefulWidget {
  const VelunePressable({super.key, required this.child, required this.onPressed, this.radius = 99, this.label, this.selected});

  final Widget child;
  final VoidCallback? onPressed;
  final double radius;
  final String? label;
  final bool? selected;

  @override
  State<VelunePressable> createState() => _VelunePressableState();
}

class _VelunePressableState extends State<VelunePressable> {
  bool _down = false, _focus = false;

  @override
  Widget build(BuildContext context) {
    final enabled = widget.onPressed != null;
    void set(bool down) => setState(() => _down = down && enabled);
    return Semantics(
      button: true,
      enabled: enabled,
      label: widget.label,
      selected: widget.selected,
      child: FocusableActionDetector(
        enabled: enabled,
        mouseCursor: enabled ? SystemMouseCursors.click : SystemMouseCursors.basic,
        onShowFocusHighlight: (value) => setState(() => _focus = value),
        actions: {ActivateIntent: CallbackAction<ActivateIntent>(onInvoke: (_) => widget.onPressed?.call())},
        child: GestureDetector(
          behavior: HitTestBehavior.opaque,
          onTap: widget.onPressed,
          onTapDown: (_) => set(true),
          onTapUp: (_) => set(false),
          onTapCancel: () => set(false),
          child: AnimatedScale(
            scale: _down ? 0.94 : 1,
            duration: veluneDuration(context, 250),
            curve: veluneSpring,
            child: DecoratedBox(
              position: DecorationPosition.foreground,
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(widget.radius),
                border: _focus ? Border.all(color: context.velune.accent, width: 2) : null,
              ),
              child: widget.child,
            ),
          ),
        ),
      ),
    );
  }
}
