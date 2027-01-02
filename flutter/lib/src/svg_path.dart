import 'dart:ui';

/// Turns SVG path data (M L H V C S Q A Z, both cases) into a [Path].
Path parseSvgPath(String data) {
  final path = Path();
  var at = 0;
  final space = RegExp(r'[\s,]*');
  final number = RegExp(r'[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?');
  final letter = RegExp(r'[MmLlHhVvCcSsQqAaZz]');

  void skip() => at = space.matchAsPrefix(data, at)!.end;
  double read() {
    skip();
    final match = number.matchAsPrefix(data, at);
    if (match == null) throw FormatException('Number expected', data, at);
    at = match.end;
    return double.parse(match[0]!);
  }

  // arc flags are single digits that may touch the next number: "100 18"
  bool flag() {
    skip();
    final c = data[at];
    if (c != '0' && c != '1') throw FormatException('Flag expected', data, at);
    at++;
    return c == '1';
  }

  var pen = Offset.zero, start = Offset.zero;
  Offset? control;
  var command = '';
  while (true) {
    skip();
    if (at >= data.length) break;
    if (letter.matchAsPrefix(data, at) != null) {
      command = data[at++];
    } else if (command.isEmpty || command == 'Z' || command == 'z') {
      throw FormatException('Command expected', data, at);
    }
    final relative = command == command.toLowerCase();
    final base = relative ? pen : Offset.zero;
    Offset point() {
      final x = read();
      return Offset(x, read()) + base;
    }

    Offset? next;
    switch (command.toUpperCase()) {
      case 'M':
        pen = start = point();
        path.moveTo(pen.dx, pen.dy);
        // further pairs after a move are lines
        command = relative ? 'l' : 'L';
      case 'L':
        pen = point();
        path.lineTo(pen.dx, pen.dy);
      case 'H':
        pen = Offset(read() + (relative ? pen.dx : 0), pen.dy);
        path.lineTo(pen.dx, pen.dy);
      case 'V':
        pen = Offset(pen.dx, read() + (relative ? pen.dy : 0));
        path.lineTo(pen.dx, pen.dy);
      case 'C':
        final a = point(), b = point();
        pen = point();
        next = b;
        path.cubicTo(a.dx, a.dy, b.dx, b.dy, pen.dx, pen.dy);
      case 'S':
        final a = control == null ? pen : pen * 2 - control;
        final b = point();
        pen = point();
        next = b;
        path.cubicTo(a.dx, a.dy, b.dx, b.dy, pen.dx, pen.dy);
      case 'Q':
        final a = point();
        pen = point();
        path.quadraticBezierTo(a.dx, a.dy, pen.dx, pen.dy);
      case 'A':
        final rx = read(), ry = read(), turn = read();
        final large = flag(), sweep = flag();
        pen = point();
        path.arcToPoint(pen, radius: Radius.elliptical(rx, ry), rotation: turn, largeArc: large, clockwise: sweep);
      case 'Z':
        path.close();
        pen = start;
    }
    control = next;
  }
  return path;
}
