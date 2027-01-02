# Velune UI for Flutter

Glass components with frosted surfaces, springy motion and 400 built-in icons. Light and dark follow the device. Same design as [velune-ui for React](https://velune-ui.vercel.app).

## Install

```bash
flutter pub add velune_ui
```

Before it is on pub.dev, install from GitHub:

```yaml
dependencies:
  velune_ui:
    git:
      url: https://github.com/Frtsnts10/velune-ui.git
      path: flutter
```

## Use

```dart
import 'package:flutter/material.dart';
import 'package:velune_ui/velune_ui.dart';

MaterialApp(
  theme: veluneTheme(accent: Colors.teal), // leave accent out for the neutral default
  darkTheme: veluneTheme(brightness: Brightness.dark, accent: Colors.teal),
  home: const Home(),
);

VeluneButton(label: 'Simpan', icon: VeluneIcons.check, variant: VeluneButtonVariant.primary, onPressed: save);
VeluneInput(label: 'Password', password: true);
VeluneDatePicker(label: 'Tanggal', value: date, onChanged: pick); // no dates before today
showVeluneToast(context, 'Tersimpan', tone: VeluneTone.success);
```

## Components

| Group | Components |
|---|---|
| Surfaces | `VeluneGlass`, `VeluneCard`, `VelunePressable` |
| Buttons | `VeluneButton`, `VeluneIconButton` (heights 36, 44, 52) |
| Forms | `VeluneInput`, `VeluneSelect`, `VeluneCheckbox`, `VeluneToggle`, `VeluneDatePicker`, `VeluneCalendar` |
| Navigation | `VeluneNavbar`, `VeluneBottomBar`, `VeluneTabs` |
| Overlays | `showVeluneModal`, `showVeluneSheet`, `showVeluneToast` |
| Display | `VeluneBadge`, `VeluneChip`, `VeluneAvatar`, `VeluneAlert`, `VeluneSkeleton`, `VeluneSpinner`, `VeluneProgress` |
| Icons | `VeluneIcon`, `VeluneIcons` (outline or duotone) |

The calendar shows Indonesian names; pass `monthNames` and `dayNames` to change them.

Brand icons (WhatsApp, LinkedIn and so on) are trademarks of their owners.

## Example

```bash
cd flutter/example
flutter create --platforms=android,ios,web .   # once, adds the platform folders
flutter run
```
