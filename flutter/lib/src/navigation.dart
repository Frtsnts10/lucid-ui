import 'package:flutter/material.dart';

import 'glass.dart';
import 'icon.dart';
import 'icon_data.dart';
import 'theme.dart';

/// A floating glass app bar. Use it as `Scaffold.appBar`.
class VeluneNavbar extends StatelessWidget implements PreferredSizeWidget {
  const VeluneNavbar({super.key, required this.title, this.leading, this.actions = const []});

  final String title;
  final Widget? leading;
  final List<Widget> actions;

  @override
  Size get preferredSize => const Size.fromHeight(72);

  @override
  Widget build(BuildContext context) => SafeArea(
        bottom: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(12, 8, 12, 0),
          child: VeluneGlass(
            radius: 24,
            padding: const EdgeInsets.symmetric(horizontal: 8),
            child: SizedBox(
              height: 60,
              child: Row(
                children: [
                  if (leading != null) leading!,
                  Expanded(
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 12),
                      child: Semantics(
                        header: true,
                        child: Text(title,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: TextStyle(fontWeight: FontWeight.w700, fontSize: 16, color: context.velune.text)),
                      ),
                    ),
                  ),
                  ...actions,
                ],
              ),
            ),
          ),
        ),
      );
}

class VeluneBarItem {
  const VeluneBarItem(this.icon, this.label);

  final VeluneIconData icon;
  final String label;
}

/// A glass bottom bar whose highlight slides to the chosen item. Use it as `Scaffold.bottomNavigationBar`.
class VeluneBottomBar extends StatelessWidget {
  const VeluneBottomBar({super.key, required this.items, required this.index, required this.onChanged});

  final List<VeluneBarItem> items;
  final int index;
  final ValueChanged<int> onChanged;

  @override
  Widget build(BuildContext context) => SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(12, 0, 12, 8),
          child: VeluneGlass(
            radius: 28,
            padding: const EdgeInsets.all(6),
            child: _Sliding(
              count: items.length,
              index: index,
              height: 52,
              radius: 22,
              itemBuilder: (i, chosen, ink) => VelunePressable(
                radius: 22,
                label: items[i].label,
                selected: chosen,
                onPressed: () => onChanged(i),
                child: ExcludeSemantics(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      VeluneIcon(items[i].icon, size: 20, color: ink),
                      const SizedBox(height: 2),
                      Text(items[i].label, maxLines: 1, overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: ink)),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      );
}

/// Segmented tabs in a pill, with a sliding highlight.
class VeluneTabs extends StatelessWidget {
  const VeluneTabs({super.key, required this.labels, required this.index, required this.onChanged});

  final List<String> labels;
  final int index;
  final ValueChanged<int> onChanged;

  @override
  Widget build(BuildContext context) => VeluneGlass(
        radius: 99,
        padding: const EdgeInsets.all(4),
        child: _Sliding(
          count: labels.length,
          index: index,
          height: 36,
          radius: 99,
          itemBuilder: (i, chosen, ink) => VelunePressable(
            selected: chosen,
            onPressed: () => onChanged(i),
            child: Center(
              child: Text(labels[i], maxLines: 1, overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: ink)),
            ),
          ),
        ),
      );
}

class _Sliding extends StatelessWidget {
  const _Sliding({required this.count, required this.index, required this.height, required this.radius, required this.itemBuilder});

  final int count, index;
  final double height, radius;
  final Widget Function(int index, bool chosen, Color ink) itemBuilder;

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    return SizedBox(
      height: height,
      child: Stack(
        children: [
          AnimatedAlign(
            alignment: Alignment(count < 2 ? 0 : index / (count - 1) * 2 - 1, 0),
            duration: veluneDuration(context, 350),
            curve: veluneSpring,
            child: FractionallySizedBox(
              widthFactor: 1 / count,
              heightFactor: 1,
              child: DecoratedBox(decoration: BoxDecoration(color: colors.accent, borderRadius: BorderRadius.circular(radius))),
            ),
          ),
          Row(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [for (var i = 0; i < count; i++) Expanded(child: itemBuilder(i, i == index, i == index ? colors.onAccent : colors.text))],
          ),
        ],
      ),
    );
  }
}
