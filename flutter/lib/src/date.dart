import 'package:flutter/material.dart';

import 'buttons.dart';
import 'forms.dart';
import 'glass.dart';
import 'icon.dart';
import 'icons.g.dart';
import 'overlays.dart';
import 'theme.dart';

const _months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const _days = ['M', 'S', 'S', 'R', 'K', 'J', 'S'];

DateTime _date(DateTime d) => DateTime(d.year, d.month, d.day);

/// A month view. Dates before [firstDate] (today unless you say otherwise) cannot be picked.
class VeluneCalendar extends StatefulWidget {
  const VeluneCalendar({
    super.key,
    required this.value,
    required this.onChanged,
    this.firstDate,
    this.lastDate,
    this.monthNames = _months,
    this.dayNames = _days,
  });

  final DateTime? value;
  final ValueChanged<DateTime> onChanged;
  final DateTime? firstDate, lastDate;
  final List<String> monthNames;

  /// Sunday first.
  final List<String> dayNames;

  @override
  State<VeluneCalendar> createState() => _VeluneCalendarState();
}

class _VeluneCalendarState extends State<VeluneCalendar> {
  DateTime get _first => _date(widget.firstDate ?? DateTime.now());
  late DateTime _month = _start();

  DateTime _start() {
    var at = _date(widget.value ?? DateTime.now());
    if (at.isBefore(_first)) at = _first;
    if (widget.lastDate != null && at.isAfter(widget.lastDate!)) at = widget.lastDate!;
    return DateTime(at.year, at.month);
  }

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    final last = widget.lastDate;
    final count = DateTime(_month.year, _month.month + 1, 0).day;
    final lead = _month.weekday % 7;
    bool off(DateTime d) => d.isBefore(_first) || (last != null && d.isAfter(last));
    final today = _date(DateTime.now());
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Row(
          children: [
            Expanded(
              child: Text('${widget.monthNames[_month.month - 1]} ${_month.year}',
                  style: TextStyle(color: colors.text, fontWeight: FontWeight.w700)),
            ),
            VeluneIconButton(
              icon: VeluneIcons.left,
              label: 'Previous month',
              size: VeluneSize.sm,
              variant: VeluneButtonVariant.ghost,
              onPressed: DateTime(_month.year, _month.month, 0).isBefore(_first) ? null : () => setState(() => _month = DateTime(_month.year, _month.month - 1)),
            ),
            VeluneIconButton(
              icon: VeluneIcons.right,
              label: 'Next month',
              size: VeluneSize.sm,
              variant: VeluneButtonVariant.ghost,
              onPressed: last != null && DateTime(_month.year, _month.month + 1).isAfter(last)
                  ? null
                  : () => setState(() => _month = DateTime(_month.year, _month.month + 1)),
            ),
          ],
        ),
        const SizedBox(height: 4),
        Row(children: [
          for (final name in widget.dayNames)
            Expanded(child: Center(child: ExcludeSemantics(child: Text(name, style: TextStyle(color: colors.muted, fontSize: 12))))),
        ]),
        for (var week = 0; week * 7 < lead + count; week++)
          Row(children: [
            for (var i = week * 7; i < week * 7 + 7; i++)
              Expanded(
                child: i < lead || i >= lead + count
                    ? const SizedBox(height: 40)
                    : _day(DateTime(_month.year, _month.month, i - lead + 1), off, today, colors),
              ),
          ]),
      ],
    );
  }

  Widget _day(DateTime day, bool Function(DateTime) off, DateTime today, VeluneColors colors) {
    final chosen = widget.value != null && _date(widget.value!) == day;
    final disabled = off(day);
    return VelunePressable(
      label: '${day.day} ${widget.monthNames[day.month - 1]} ${day.year}',
      selected: chosen,
      onPressed: disabled ? null : () => widget.onChanged(day),
      child: ExcludeSemantics(
        child: Container(
          height: 40,
          alignment: Alignment.center,
          decoration: BoxDecoration(color: chosen ? colors.accent : Colors.transparent, shape: BoxShape.circle),
          child: Text(
            '${day.day}',
            style: TextStyle(
              color: chosen ? colors.onAccent : colors.text.withValues(alpha: disabled ? 0.3 : 1),
              fontWeight: day == today ? FontWeight.w800 : FontWeight.w400,
              decoration: day == today ? TextDecoration.underline : null,
              decorationColor: chosen ? colors.onAccent : colors.text,
            ),
          ),
        ),
      ),
    );
  }
}

/// A date field that opens the calendar in a sheet. It cannot go back before today;
/// for a date of birth pass an early [firstDate] and `lastDate: DateTime.now()`.
class VeluneDatePicker extends StatelessWidget {
  const VeluneDatePicker({super.key, required this.label, required this.value, required this.onChanged, this.firstDate, this.lastDate, this.placeholder = '-'});

  final String label;
  final DateTime? value;
  final ValueChanged<DateTime> onChanged;
  final DateTime? firstDate, lastDate;
  final String placeholder;

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    final v = value;
    return VelunePressable(
      radius: 18,
      onPressed: () async {
        final picked = await showVeluneSheet<DateTime>(
          context,
          builder: (sheet) => VeluneCalendar(value: v, firstDate: firstDate, lastDate: lastDate, onChanged: (d) => Navigator.pop(sheet, d)),
        );
        if (picked != null) onChanged(picked);
      },
      child: VeluneField(
        label: label,
        trailing: const VeluneIcon(VeluneIcons.calendar),
        child: Text(v == null ? placeholder : '${v.day} ${_months[v.month - 1].substring(0, 3)} ${v.year}',
            style: TextStyle(fontSize: 16, color: colors.text)),
      ),
    );
  }
}
