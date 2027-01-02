import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
// ignore: implementation_imports
import 'package:velune_ui/src/svg_path.dart';
import 'package:velune_ui/velune_ui.dart';

import '../example/lib/main.dart';

Widget host(Widget child, {Brightness brightness = Brightness.light}) =>
    MaterialApp(theme: veluneTheme(brightness: brightness), home: Scaffold(body: Center(child: child)));

void main() {
  test('all 400 icons parse and stay on the 24 grid', () {
    expect(VeluneIcons.all.length, 400);
    for (final entry in VeluneIcons.all.entries) {
      for (final data in [entry.value.path, entry.value.back]) {
        // walk the drawn line: getBounds also counts curve control points
        final metrics = parseSvgPath(data).computeMetrics().toList();
        expect(metrics, isNotEmpty, reason: entry.key);
        for (final m in metrics) {
          for (var at = 0.0; at <= m.length; at += 1) {
            final p = m.getTangentForOffset(at)!.position;
            expect(p.dx >= 0 && p.dx <= 24 && p.dy >= 0 && p.dy <= 24, isTrue, reason: '${entry.key} $p');
          }
        }
      }
    }
  });

  test('text on any accent stays readable in both modes', () {
    for (final seed in [Colors.yellow, Colors.red, Colors.teal, const Color(0xFF000080), Colors.white, Colors.black]) {
      for (final base in [VeluneColors.light, VeluneColors.dark]) {
        final c = base.withAccent(seed);
        expect(contrastRatio(c.onAccent, c.accent), greaterThanOrEqualTo(4.5), reason: '$seed');
        expect(contrastRatio(c.onAccent, c.accent2), greaterThanOrEqualTo(4.5), reason: '$seed');
      }
    }
  });

  testWidgets('controls share the three heights and disabled ones do nothing', (tester) async {
    var taps = 0;
    for (final size in VeluneSize.values) {
      await tester.pumpWidget(host(Row(mainAxisSize: MainAxisSize.min, children: [
        VeluneButton(label: 'A', size: size, onPressed: () => taps++),
        VeluneIconButton(icon: VeluneIcons.x, label: 'Close', size: size, onPressed: () => taps++),
        VeluneChip('C', size: size),
      ])));
      for (final type in [VeluneButton, VeluneIconButton, VeluneChip]) {
        expect(tester.getSize(find.byType(type)).height, size.height, reason: '$type $size');
      }
    }
    await tester.tap(find.byType(VeluneButton));
    expect(taps, 1);
    await tester.pumpWidget(host(const VeluneButton(label: 'A', onPressed: null)));
    await tester.tap(find.byType(VeluneButton), warnIfMissed: false);
    expect(taps, 1);
  });

  testWidgets('no white edge in light mode', (tester) async {
    await tester.pumpWidget(host(const VeluneCard(child: Text('x'))));
    final borders = tester.widgetList<DecoratedBox>(find.byType(DecoratedBox)).map((d) => (d.decoration as dynamic)).whereType<BoxDecoration>();
    expect(borders.every((d) => d.border == null), isTrue);
  });

  testWidgets('password eye shows and hides the text', (tester) async {
    await tester.pumpWidget(host(const VeluneInput(label: 'Password', password: true)));
    bool hidden() => tester.widget<TextField>(find.byType(TextField)).obscureText;
    expect(hidden(), isTrue);
    await tester.tap(find.bySemanticsLabel('Show password'));
    await tester.pump();
    expect(hidden(), isFalse);
  });

  testWidgets('the calendar cannot go back before today', (tester) async {
    final now = DateTime.now();
    DateTime? picked;
    await tester.pumpWidget(host(VeluneCalendar(value: null, onChanged: (d) => picked = d)));
    VeluneIconButton previous() => tester.widget(find.byWidgetPredicate((w) => w is VeluneIconButton && w.icon == VeluneIcons.left));
    expect(previous().onPressed, isNull);
    if (now.day > 1) {
      await tester.tap(find.text('${now.day - 1}'), warnIfMissed: false);
      expect(picked, isNull);
    }
    await tester.tap(find.text('${now.day}'));
    expect(picked, DateTime(now.year, now.month, now.day));
    await tester.pumpWidget(host(VeluneCalendar(value: null, firstDate: DateTime(1950), lastDate: now, onChanged: (_) {})));
    expect(previous().onPressed, isNotNull);
  });

  testWidgets('select, date sheet and toast work', (tester) async {
    String? city;
    DateTime? date;
    await tester.pumpWidget(host(Column(mainAxisSize: MainAxisSize.min, children: [
      VeluneSelect<String>(label: 'City', value: null, options: const {'a': 'Alpha', 'b': 'Beta'}, onChanged: (v) => city = v),
      VeluneDatePicker(label: 'Date', value: null, onChanged: (d) => date = d),
      Builder(builder: (c) => VeluneButton(label: 'Toast', onPressed: () => showVeluneToast(c, 'Saved'))),
    ])));
    await tester.tap(find.byType(VeluneSelect<String>));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Beta'));
    await tester.pumpAndSettle();
    expect(city, 'b');

    await tester.tap(find.byType(VeluneDatePicker));
    await tester.pumpAndSettle();
    await tester.tap(find.text('${DateTime.now().day}'));
    await tester.pumpAndSettle();
    expect(date, isNotNull);

    await tester.tap(find.text('Toast'));
    await tester.pumpAndSettle();
    expect(find.text('Saved'), findsOneWidget);
    await tester.pump(const Duration(seconds: 3));
    await tester.pumpAndSettle();
    expect(find.text('Saved'), findsNothing);
  });

  for (final brightness in Brightness.values) {
    testWidgets('the example app runs on a small phone, ${brightness.name}', (tester) async {
      tester.view.physicalSize = const Size(320, 640);
      tester.view.devicePixelRatio = 1;
      tester.platformDispatcher.platformBrightnessTestValue = brightness;
      addTearDown(tester.view.reset);
      addTearDown(tester.platformDispatcher.clearPlatformBrightnessTestValue);
      await tester.pumpWidget(const ExampleApp());
      await tester.pump(const Duration(milliseconds: 500));
      expect(Theme.of(tester.element(find.byType(Gallery))).brightness, brightness);
      await tester.tap(find.bySemanticsLabel('Display'));
      // the skeleton and spinner never settle
      await tester.pump(const Duration(milliseconds: 500));
      await tester.tap(find.text('Modal'));
      await tester.pump(const Duration(milliseconds: 500));
      expect(find.text('Hapus data?'), findsOneWidget);
      await tester.tap(find.text('Hapus'));
      await tester.pump(const Duration(milliseconds: 500));
      await tester.tap(find.text('Bottom sheet'));
      await tester.pump(const Duration(milliseconds: 500));
      expect(find.text('Bagikan'), findsOneWidget);
      await tester.tapAt(const Offset(10, 10));
      await tester.pump(const Duration(milliseconds: 500));
      await tester.tap(find.bySemanticsLabel('Icons'));
      await tester.pump(const Duration(milliseconds: 500));
      expect(tester.takeException(), isNull);
    });
  }
}
