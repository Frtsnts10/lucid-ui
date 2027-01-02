import 'dart:async';
import 'dart:ui';

import 'package:flutter/material.dart';

import 'display.dart';
import 'glass.dart';
import 'theme.dart';

/// A centred dialog over a blurred page. Close it with `Navigator.pop(context, result)`.
Future<T?> showVeluneModal<T>(BuildContext context, {required String title, required WidgetBuilder builder, bool dismissible = true}) =>
    showGeneralDialog<T>(
      context: context,
      barrierDismissible: dismissible,
      barrierLabel: MaterialLocalizations.of(context).modalBarrierDismissLabel,
      barrierColor: const Color(0x55000000),
      transitionDuration: veluneDuration(context, 300),
      transitionBuilder: (context, animation, _, child) => BackdropFilter(
        filter: ImageFilter.blur(sigmaX: 14 * animation.value, sigmaY: 14 * animation.value),
        child: FadeTransition(
          opacity: animation,
          child: ScaleTransition(scale: Tween(begin: 0.92, end: 1.0).animate(CurvedAnimation(parent: animation, curve: veluneSpring)), child: child),
        ),
      ),
      pageBuilder: (context, _, __) => SafeArea(
        child: AnimatedPadding(
          duration: veluneDuration(context, 150),
          padding: MediaQuery.viewInsetsOf(context) + const EdgeInsets.all(20),
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 420),
              child: _Panel(title: title, radius: 28, child: builder(context)),
            ),
          ),
        ),
      ),
    );

/// A panel that slides up from the bottom and can be dragged down to close.
Future<T?> showVeluneSheet<T>(BuildContext context, {String? title, required WidgetBuilder builder}) => showModalBottomSheet<T>(
      context: context,
      isScrollControlled: true,
      useSafeArea: true,
      backgroundColor: Colors.transparent,
      barrierColor: const Color(0x55000000),
      builder: (context) => Padding(
        padding: EdgeInsets.fromLTRB(8, 0, 8, 8 + MediaQuery.viewInsetsOf(context).bottom),
        child: _Panel(title: title, radius: 28, handle: true, child: builder(context)),
      ),
    );

class _Panel extends StatelessWidget {
  const _Panel({this.title, required this.radius, required this.child, this.handle = false});

  final String? title;
  final double radius;
  final Widget child;
  final bool handle;

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    return Material(
      type: MaterialType.transparency,
      child: VeluneGlass(
        radius: radius,
        color: colors.pop,
        blur: 24,
        padding: const EdgeInsets.all(20),
        child: SingleChildScrollView(
          child: DefaultTextStyle.merge(
            style: TextStyle(color: colors.text, fontSize: 14),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                if (handle)
                  Center(
                    child: Container(
                      width: 40,
                      height: 4,
                      margin: const EdgeInsets.only(bottom: 16),
                      decoration: ShapeDecoration(color: colors.muted.withValues(alpha: 0.4), shape: const StadiumBorder()),
                    ),
                  ),
                if (title != null) ...[
                  Semantics(header: true, child: Text(title!, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700))),
                  const SizedBox(height: 12),
                ],
                child,
              ],
            ),
          ),
        ),
      ),
    );
  }
}

OverlayEntry? _toast;

/// A short message that slides in at the top, above modals and sheets, and leaves by itself.
void showVeluneToast(BuildContext context, String message, {VeluneTone tone = VeluneTone.neutral, Duration duration = const Duration(seconds: 3)}) {
  final overlay = Overlay.of(context, rootOverlay: true);
  final themes = InheritedTheme.capture(from: context, to: overlay.context);
  _toast?.remove();
  late final OverlayEntry entry;
  entry = OverlayEntry(
    builder: (_) => themes.wrap(_Toast(
      message: message,
      tone: tone,
      duration: duration,
      onGone: () {
        if (_toast != entry) return;
        entry.remove();
        _toast = null;
      },
    )),
  );
  _toast = entry;
  overlay.insert(entry);
}

class _Toast extends StatefulWidget {
  const _Toast({required this.message, required this.tone, required this.duration, required this.onGone});

  final String message;
  final VeluneTone tone;
  final Duration duration;
  final VoidCallback onGone;

  @override
  State<_Toast> createState() => _ToastState();
}

class _ToastState extends State<_Toast> with SingleTickerProviderStateMixin {
  late final AnimationController _in = AnimationController(vsync: this);
  Timer? _timer;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_timer != null) return;
    _in.duration = veluneDuration(context, 300);
    _in.forward();
    _timer = Timer(widget.duration, () async {
      await _in.reverse();
      widget.onGone();
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    _in.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    return Positioned(
      top: MediaQuery.paddingOf(context).top + 12,
      left: 16,
      right: 16,
      child: Center(
        child: FadeTransition(
          opacity: _in,
          child: SlideTransition(
            position: Tween(begin: const Offset(0, -0.6), end: Offset.zero).animate(CurvedAnimation(parent: _in, curve: Curves.easeOut)),
            child: Semantics(
              liveRegion: true,
              child: Material(
                type: MaterialType.transparency,
                child: VeluneGlass(
                  radius: 18,
                  color: colors.pop,
                  padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 14),
                  child: Text(widget.message, style: TextStyle(color: toneColor(colors, widget.tone), fontWeight: FontWeight.w600, fontSize: 14)),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
