import 'dart:math' as math;

import 'package:flutter/material.dart';

import 'glass.dart';
import 'icon.dart';
import 'icon_data.dart';
import 'icons.g.dart';
import 'theme.dart';

enum VeluneTone { neutral, accent, success, warning, danger, info }

Color toneColor(VeluneColors colors, VeluneTone tone) => switch (tone) {
      VeluneTone.neutral || VeluneTone.accent => colors.text,
      VeluneTone.success => colors.success,
      VeluneTone.warning => colors.warning,
      VeluneTone.danger => colors.danger,
      VeluneTone.info => colors.info,
    };

class VeluneBadge extends StatelessWidget {
  const VeluneBadge(this.label, {super.key, this.tone = VeluneTone.neutral});

  final String label;
  final VeluneTone tone;

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 3),
      decoration: ShapeDecoration(
        color: tone == VeluneTone.accent ? colors.accent2.withValues(alpha: 0.2) : const Color(0x24808080),
        shape: const StadiumBorder(),
      ),
      child: Text(label,
          style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: tone == VeluneTone.neutral ? colors.muted : toneColor(colors, tone))),
    );
  }
}

class VeluneChip extends StatelessWidget {
  const VeluneChip(this.label, {super.key, this.onRemove, this.removeLabel = 'Remove', this.size = VeluneSize.md});

  final String label;
  final VoidCallback? onRemove;
  final String removeLabel;
  final VeluneSize size;

  @override
  Widget build(BuildContext context) => VeluneGlass(
        radius: 99,
        child: SizedBox(
          height: size.height,
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              const SizedBox(width: 14),
              Text(label, style: TextStyle(fontSize: 13, fontWeight: FontWeight.w500, color: context.velune.text)),
              if (onRemove != null)
                VelunePressable(
                  label: '$removeLabel $label',
                  onPressed: onRemove,
                  child: SizedBox.square(dimension: size.height, child: const Center(child: VeluneIcon(VeluneIcons.x, size: 14))),
                )
              else
                const SizedBox(width: 14),
            ],
          ),
        ),
      );
}

class VeluneAvatar extends StatelessWidget {
  const VeluneAvatar(this.name, {super.key, this.image, this.size = 40});

  final String name;
  final ImageProvider? image;
  final double size;

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    final initials = name.trim().split(RegExp(r'\s+')).where((w) => w.isNotEmpty).take(2).map((w) => w[0].toUpperCase()).join();
    final text = Center(child: Text(initials, style: TextStyle(color: colors.onAccent, fontWeight: FontWeight.w600, fontSize: size * 0.34)));
    return Semantics(
      label: name,
      image: true,
      excludeSemantics: true,
      child: ClipOval(
        child: ColoredBox(
          color: colors.accent,
          child: SizedBox.square(
            dimension: size,
            child: image == null ? text : Image(image: image!, fit: BoxFit.cover, errorBuilder: (_, __, ___) => text),
          ),
        ),
      ),
    );
  }
}

class VeluneAlert extends StatelessWidget {
  const VeluneAlert({super.key, required this.title, this.message, this.tone = VeluneTone.info, this.icon});

  final String title;
  final String? message;
  final VeluneTone tone;
  final VeluneIconData? icon;

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    final ink = toneColor(colors, tone);
    return VeluneGlass(
      radius: 18,
      padding: const EdgeInsets.all(14),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          VeluneIcon(icon ?? (tone == VeluneTone.success ? VeluneIcons.check : tone == VeluneTone.neutral || tone == VeluneTone.info ? VeluneIcons.info : VeluneIcons.alert), color: ink, size: 20),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: TextStyle(color: colors.text, fontWeight: FontWeight.w700, fontSize: 14)),
                if (message != null) Text(message!, style: TextStyle(color: colors.muted, fontSize: 13)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// A pulsing placeholder while content loads.
class VeluneSkeleton extends StatefulWidget {
  const VeluneSkeleton({super.key, this.width, this.height = 16, this.radius = 10});

  final double? width;
  final double height, radius;

  @override
  State<VeluneSkeleton> createState() => _VeluneSkeletonState();
}

class _VeluneSkeletonState extends State<VeluneSkeleton> with SingleTickerProviderStateMixin {
  late final AnimationController _pulse = AnimationController(vsync: this, duration: const Duration(milliseconds: 900));

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (MediaQuery.maybeDisableAnimationsOf(context) ?? false) {
      _pulse.stop();
    } else if (!_pulse.isAnimating) {
      _pulse.repeat(reverse: true);
    }
  }

  @override
  void dispose() {
    _pulse.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => FadeTransition(
        opacity: Tween(begin: 1.0, end: 0.45).animate(_pulse),
        child: Container(
          width: widget.width,
          height: widget.height,
          decoration: BoxDecoration(color: const Color(0x2E808080), borderRadius: BorderRadius.circular(widget.radius)),
        ),
      );
}

class VeluneSpinner extends StatefulWidget {
  const VeluneSpinner({super.key, this.size = 20, this.color, this.label = 'Loading'});

  final double size;
  final Color? color;
  final String label;

  @override
  State<VeluneSpinner> createState() => _VeluneSpinnerState();
}

class _VeluneSpinnerState extends State<VeluneSpinner> with SingleTickerProviderStateMixin {
  // keeps turning with reduced motion: a frozen spinner reads as a hang
  late final AnimationController _turn = AnimationController(vsync: this, duration: const Duration(milliseconds: 700))..repeat();

  @override
  void dispose() {
    _turn.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Semantics(
        label: widget.label,
        child: RotationTransition(
          turns: _turn,
          child: CustomPaint(size: Size.square(widget.size), painter: _Arc(widget.color ?? context.velune.text)),
        ),
      );
}

class _Arc extends CustomPainter {
  _Arc(this.color);

  final Color color;

  @override
  void paint(Canvas canvas, Size size) => canvas.drawArc(
        (Offset.zero & size).deflate(1),
        0,
        math.pi * 1.5,
        false,
        Paint()
          ..color = color
          ..style = PaintingStyle.stroke
          ..strokeWidth = 2
          ..strokeCap = StrokeCap.round,
      );

  @override
  bool shouldRepaint(_Arc old) => old.color != color;
}

/// A progress bar from 0 to 1.
class VeluneProgress extends StatelessWidget {
  const VeluneProgress({super.key, required this.value, required this.label});

  final double value;
  final String label;

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    final at = value.clamp(0.0, 1.0);
    return Semantics(
      label: label,
      value: '${(at * 100).round()}%',
      child: ClipRRect(
        borderRadius: BorderRadius.circular(99),
        child: Container(
          height: 8,
          color: const Color(0x33808080),
          alignment: Alignment.centerLeft,
          child: AnimatedFractionallySizedBox(
            duration: veluneDuration(context, 400),
            curve: Curves.easeOut,
            widthFactor: at,
            heightFactor: 1,
            child: ColoredBox(color: colors.accent),
          ),
        ),
      ),
    );
  }
}
