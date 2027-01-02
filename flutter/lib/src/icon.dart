import 'package:flutter/material.dart';

import 'icon_data.dart';
import 'svg_path.dart';

enum VeluneIconStyle { outline, duotone }

/// The Velune signature: a gradient glass shard, an offset "print" shadow, both or none.
enum VeluneIconTouch { glass, print, both, none }

class VeluneIcon extends StatelessWidget {
  const VeluneIcon(this.icon, {super.key, this.size = 18, this.color, this.weight = 2, this.style = VeluneIconStyle.outline, this.touch, this.label});

  final VeluneIconData icon;
  final double size;

  /// Defaults to the colour of the surrounding text.
  final Color? color;

  /// Line width on the 24 grid: 2 regular, 2.5 bold.
  final double weight;
  final VeluneIconStyle style;
  final VeluneIconTouch? touch;

  /// Read out by screen readers; leave empty for decoration.
  final String? label;

  @override
  Widget build(BuildContext context) {
    final ink = color ?? DefaultTextStyle.of(context).style.color ?? IconTheme.of(context).color ?? const Color(0xFF161827);
    final paint = CustomPaint(
      size: Size.square(size),
      painter: _IconPainter(icon, ink, weight, style,
          touch ?? (style == VeluneIconStyle.duotone || icon.social ? VeluneIconTouch.none : VeluneIconTouch.glass)),
    );
    return label == null ? ExcludeSemantics(child: paint) : Semantics(label: label, image: true, child: paint);
  }
}

class _IconPainter extends CustomPainter {
  _IconPainter(this.icon, this.color, this.weight, this.style, this.touch);

  final VeluneIconData icon;
  final Color color;
  final double weight;
  final VeluneIconStyle style;
  final VeluneIconTouch touch;

  static final _cache = <String, Path>{};
  static Path _path(String data) => _cache[data] ??= parseSvgPath(data);

  @override
  void paint(Canvas canvas, Size size) {
    canvas.scale(size.width / 24);
    final line = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = weight
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;
    if (touch == VeluneIconTouch.glass || touch == VeluneIconTouch.both) {
      const shard = Rect.fromLTWH(10.5, 10.5, 12, 12);
      canvas.drawRRect(
        RRect.fromRectAndRadius(shard, const Radius.circular(4.5)),
        Paint()
          ..shader = const LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [Color(0xA6FFCF8A), Color(0xA6B9A0FF)],
          ).createShader(shard),
      );
    }
    if (touch == VeluneIconTouch.print || touch == VeluneIconTouch.both) {
      canvas.drawPath(_path(icon.path).shift(const Offset(1.7, 1.7)), Paint.from(line)..color = const Color(0xBFFF9573));
    }
    if (style == VeluneIconStyle.duotone) {
      canvas.drawPath(_path(icon.back).shift(const Offset(1.5, 1.5)), Paint()..color = color.withValues(alpha: 0.25));
    }
    canvas.drawPath(_path(icon.path), line);
  }

  @override
  bool shouldRepaint(_IconPainter old) =>
      old.icon != icon || old.color != color || old.weight != weight || old.style != style || old.touch != touch;
}
