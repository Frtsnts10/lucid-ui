import 'package:flutter/material.dart';

import 'glass.dart';
import 'icon.dart';
import 'icons.g.dart';
import 'theme.dart';

/// The shared shape of Input, Select and DatePicker: a small label above the value.
class VeluneField extends StatelessWidget {
  const VeluneField({super.key, required this.label, required this.child, this.error, this.trailing, this.focused = false});

  final String label;
  final Widget child;
  final String? error;
  final Widget? trailing;
  final bool focused;

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    final edge = error != null ? colors.danger : (focused ? colors.accent : Colors.transparent);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        VeluneGlass(
          radius: 18,
          child: AnimatedContainer(
            duration: veluneDuration(context, 200),
            constraints: const BoxConstraints(minHeight: 62),
            padding: const EdgeInsets.fromLTRB(16, 8, 12, 8),
            decoration: BoxDecoration(borderRadius: BorderRadius.circular(18), border: Border.all(color: edge, width: 1.5)),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisSize: MainAxisSize.min,
                    children: [Text(label, style: TextStyle(fontSize: 12, color: colors.muted)), const SizedBox(height: 2), child],
                  ),
                ),
                if (trailing != null) trailing!,
              ],
            ),
          ),
        ),
        if (error != null)
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 4, 16, 0),
            child: Text(error!, style: TextStyle(fontSize: 12, color: colors.danger)),
          ),
      ],
    );
  }
}

/// A text field. `password: true` adds the eye button.
class VeluneInput extends StatefulWidget {
  const VeluneInput({
    super.key,
    required this.label,
    this.controller,
    this.hint,
    this.error,
    this.password = false,
    this.keyboardType,
    this.autofillHints,
    this.onChanged,
    this.onSubmitted,
    this.maxLines = 1,
    this.showPasswordLabel = 'Show password',
  });

  final String label;
  final TextEditingController? controller;
  final String? hint;
  final String? error;
  final bool password;
  final TextInputType? keyboardType;
  final Iterable<String>? autofillHints;
  final ValueChanged<String>? onChanged;
  final ValueChanged<String>? onSubmitted;
  final int maxLines;
  final String showPasswordLabel;

  @override
  State<VeluneInput> createState() => _VeluneInputState();
}

class _VeluneInputState extends State<VeluneInput> {
  final _focus = FocusNode();
  bool _visible = false;

  @override
  void initState() {
    super.initState();
    _focus.addListener(() => setState(() {}));
  }

  @override
  void dispose() {
    _focus.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    return VeluneField(
      label: widget.label,
      error: widget.error,
      focused: _focus.hasFocus,
      trailing: widget.password
          ? VelunePressable(
              label: widget.showPasswordLabel,
              selected: _visible,
              onPressed: () => setState(() => _visible = !_visible),
              child: SizedBox.square(dimension: 44, child: Center(child: VeluneIcon(_visible ? VeluneIcons.eyeOff : VeluneIcons.eye, size: 20))),
            )
          : null,
      // the field's own name for screen readers; the visible label is a separate text
      child: Semantics(
        label: widget.label,
        child: TextField(
          controller: widget.controller,
          focusNode: _focus,
          obscureText: widget.password && !_visible,
          keyboardType: widget.keyboardType,
          autofillHints: widget.autofillHints,
          maxLines: widget.password ? 1 : widget.maxLines,
          onChanged: widget.onChanged,
          onSubmitted: widget.onSubmitted,
          style: TextStyle(fontSize: 16, color: colors.text),
          decoration: InputDecoration.collapsed(hintText: widget.hint, hintStyle: TextStyle(color: colors.muted.withValues(alpha: 0.7))),
        ),
      ),
    );
  }
}

/// A dropdown. [options] maps each value to the text shown for it.
class VeluneSelect<T> extends StatefulWidget {
  const VeluneSelect({super.key, required this.label, required this.options, required this.value, required this.onChanged, this.placeholder = '-'});

  final String label;
  final Map<T, String> options;
  final T? value;
  final ValueChanged<T> onChanged;
  final String placeholder;

  @override
  State<VeluneSelect<T>> createState() => _VeluneSelectState<T>();
}

class _VeluneSelectState<T> extends State<VeluneSelect<T>> {
  final _menu = MenuController();

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    return LayoutBuilder(
      builder: (context, box) => MenuAnchor(
        controller: _menu,
        style: MenuStyle(
          backgroundColor: WidgetStatePropertyAll(colors.pop.withValues(alpha: 0.98)),
          surfaceTintColor: const WidgetStatePropertyAll(Colors.transparent),
          shape: WidgetStatePropertyAll(RoundedRectangleBorder(borderRadius: BorderRadius.circular(20))),
          padding: const WidgetStatePropertyAll(EdgeInsets.all(6)),
          maximumSize: const WidgetStatePropertyAll(Size(double.infinity, 260)),
        ),
        menuChildren: [
          for (final entry in widget.options.entries)
            MenuItemButton(
              onPressed: () => widget.onChanged(entry.key),
              style: ButtonStyle(
                minimumSize: WidgetStatePropertyAll(Size(box.hasBoundedWidth ? box.maxWidth - 12 : 220, 44)),
                shape: WidgetStatePropertyAll(RoundedRectangleBorder(borderRadius: BorderRadius.circular(14))),
              ),
              trailingIcon: entry.key == widget.value ? const VeluneIcon(VeluneIcons.check, size: 16) : null,
              child: Text(entry.value, style: TextStyle(color: colors.text, fontWeight: entry.key == widget.value ? FontWeight.w700 : FontWeight.w400)),
            ),
        ],
        child: VelunePressable(
          radius: 18,
          onPressed: () => _menu.isOpen ? _menu.close() : _menu.open(),
          child: VeluneField(
            label: widget.label,
            trailing: const VeluneIcon(VeluneIcons.down),
            child: Text(widget.options[widget.value] ?? widget.placeholder, style: TextStyle(fontSize: 16, color: colors.text)),
          ),
        ),
      ),
    );
  }
}

class VeluneCheckbox extends StatelessWidget {
  const VeluneCheckbox({super.key, required this.label, required this.value, required this.onChanged});

  final String label;
  final bool value;
  final ValueChanged<bool>? onChanged;

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    return _Choice(
      label: label,
      value: value,
      onChanged: onChanged,
      leading: AnimatedContainer(
        duration: veluneDuration(context, 200),
        width: 22,
        height: 22,
        decoration: BoxDecoration(
          color: value ? colors.accent : Colors.transparent,
          borderRadius: BorderRadius.circular(7),
          border: Border.all(color: value ? colors.accent : colors.muted, width: 2),
        ),
        child: AnimatedScale(
          scale: value ? 1 : 0,
          duration: veluneDuration(context),
          curve: veluneSpring,
          child: Center(child: VeluneIcon(VeluneIcons.check, size: 14, weight: 3, color: colors.onAccent, touch: VeluneIconTouch.none)),
        ),
      ),
    );
  }
}

class VeluneToggle extends StatelessWidget {
  const VeluneToggle({super.key, required this.label, required this.value, required this.onChanged});

  final String label;
  final bool value;
  final ValueChanged<bool>? onChanged;

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    return _Choice(
      label: label,
      value: value,
      onChanged: onChanged,
      toggle: true,
      trailing: AnimatedContainer(
        duration: veluneDuration(context, 200),
        width: 50,
        height: 30,
        padding: const EdgeInsets.all(3),
        decoration: ShapeDecoration(color: value ? colors.accent : colors.muted.withValues(alpha: 0.35), shape: const StadiumBorder()),
        child: AnimatedAlign(
          alignment: value ? Alignment.centerRight : Alignment.centerLeft,
          duration: veluneDuration(context),
          curve: veluneSpring,
          child: Container(
            width: 24,
            height: 24,
            decoration: BoxDecoration(color: value ? colors.onAccent : Colors.white, shape: BoxShape.circle),
          ),
        ),
      ),
    );
  }
}

class _Choice extends StatelessWidget {
  const _Choice({required this.label, required this.value, required this.onChanged, this.leading, this.trailing, this.toggle = false});

  final String label;
  final bool value, toggle;
  final ValueChanged<bool>? onChanged;
  final Widget? leading, trailing;

  @override
  Widget build(BuildContext context) => MergeSemantics(
        child: Semantics(
          checked: toggle ? null : value,
          toggled: toggle ? value : null,
          child: VelunePressable(
            radius: 12,
            onPressed: onChanged == null ? null : () => onChanged!(!value),
            child: Opacity(
              opacity: onChanged == null ? 0.5 : 1,
              child: ConstrainedBox(
                constraints: const BoxConstraints(minHeight: 44),
                child: Row(
                  children: [
                    if (leading != null) ...[leading!, const SizedBox(width: 10)],
                    Expanded(child: Text(label, style: TextStyle(color: context.velune.text, fontSize: 14))),
                    if (trailing != null) ...[const SizedBox(width: 12), trailing!],
                  ],
                ),
              ),
            ),
          ),
        ),
      );
}
