import 'package:flutter/material.dart';
import 'package:velune_ui/velune_ui.dart';

void main() => runApp(const ExampleApp());

class ExampleApp extends StatelessWidget {
  const ExampleApp({super.key});

  @override
  Widget build(BuildContext context) => MaterialApp(
        title: 'Velune UI',
        debugShowCheckedModeBanner: false,
        // themeMode defaults to the device setting
        theme: veluneTheme(),
        darkTheme: veluneTheme(brightness: Brightness.dark),
        home: const Gallery(),
      );
}

class Gallery extends StatefulWidget {
  const Gallery({super.key});

  @override
  State<Gallery> createState() => _GalleryState();
}

class _GalleryState extends State<Gallery> {
  int _page = 0, _tab = 0;
  bool _agree = true, _notify = true;
  String? _city = 'jkt';
  DateTime? _date;
  final _chips = ['Next.js', 'Flutter'];

  @override
  Widget build(BuildContext context) {
    final colors = context.velune;
    final pages = [_forms(), _display(), _icons()];
    return Scaffold(
      extendBody: true,
      extendBodyBehindAppBar: true,
      appBar: VeluneNavbar(
        title: 'Velune UI',
        actions: [
          VeluneIconButton(
            icon: VeluneIcons.bell,
            label: 'Notifications',
            variant: VeluneButtonVariant.ghost,
            onPressed: () => showVeluneToast(context, 'No new notifications'),
          ),
        ],
      ),
      bottomNavigationBar: VeluneBottomBar(
        index: _page,
        onChanged: (i) => setState(() => _page = i),
        items: const [
          VeluneBarItem(VeluneIcons.edit, 'Form'),
          VeluneBarItem(VeluneIcons.home, 'Display'),
          VeluneBarItem(VeluneIcons.star, 'Icons'),
        ],
      ),
      body: DecoratedBox(
        // some colour behind the glass, so the blur has something to show
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [Color.lerp(colors.background, const Color(0xFFFFCF8A), 0.25)!, colors.background, Color.lerp(colors.background, const Color(0xFFB9A0FF), 0.25)!],
          ),
        ),
        child: Builder(
          builder: (context) => ListView(
            padding: MediaQuery.paddingOf(context) + const EdgeInsets.all(16),
            children: [
              for (final child in pages[_page]) Padding(padding: const EdgeInsets.only(bottom: 16), child: child),
            ],
          ),
        ),
      ),
    );
  }

  List<Widget> _forms() => [
        VeluneTabs(labels: const ['Masuk', 'Daftar'], index: _tab, onChanged: (i) => setState(() => _tab = i)),
        const VeluneInput(label: 'Email', hint: 'nama@email.com', keyboardType: TextInputType.emailAddress),
        const VeluneInput(label: 'Password', password: true),
        VeluneSelect<String>(
          label: 'Kota',
          value: _city,
          options: const {'jkt': 'Jakarta', 'bdg': 'Bandung', 'sby': 'Surabaya'},
          onChanged: (v) => setState(() => _city = v),
        ),
        VeluneDatePicker(label: 'Tanggal', value: _date, onChanged: (d) => setState(() => _date = d)),
        VeluneCard(
          child: Column(children: [
            VeluneCheckbox(label: 'Saya setuju', value: _agree, onChanged: (v) => setState(() => _agree = v)),
            VeluneToggle(label: 'Notifikasi', value: _notify, onChanged: (v) => setState(() => _notify = v)),
          ]),
        ),
        VeluneButton(
          label: 'Simpan',
          icon: VeluneIcons.check,
          variant: VeluneButtonVariant.primary,
          fullWidth: true,
          onPressed: _agree ? () => showVeluneToast(context, 'Tersimpan', tone: VeluneTone.success) : null,
        ),
      ];

  List<Widget> _display() => [
        const VeluneAlert(title: 'Versi Flutter', message: 'Komponen yang sama, sekarang di Android dan iOS.'),
        VeluneCard(
          child: Row(children: [
            const VeluneAvatar('Velune UI'),
            const SizedBox(width: 12),
            const Expanded(child: Text('Velune UI')),
            const VeluneBadge('Baru', tone: VeluneTone.accent),
          ]),
        ),
        Wrap(spacing: 8, runSpacing: 8, children: [
          for (final chip in _chips) VeluneChip(chip, onRemove: () => setState(() => _chips.remove(chip))),
        ]),
        Wrap(spacing: 8, runSpacing: 8, children: [
          VeluneButton(
            label: 'Modal',
            onPressed: () => showVeluneModal<void>(
              context,
              title: 'Hapus data?',
              builder: (dialog) => Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                const Text('Data yang dihapus tidak bisa dikembalikan.'),
                const SizedBox(height: 16),
                VeluneButton(label: 'Hapus', variant: VeluneButtonVariant.danger, onPressed: () => Navigator.pop(dialog)),
              ]),
            ),
          ),
          VeluneButton(
            label: 'Bottom sheet',
            onPressed: () => showVeluneSheet<void>(context, title: 'Bagikan', builder: (_) => const Text('Pilih aplikasi tujuan.')),
          ),
        ]),
        const VeluneCard(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            VeluneSkeleton(width: 160),
            SizedBox(height: 10),
            VeluneSkeleton(),
            SizedBox(height: 16),
            VeluneProgress(value: 0.65, label: 'Unggahan'),
            SizedBox(height: 16),
            VeluneSpinner(),
          ]),
        ),
      ];

  List<Widget> _icons() => [
        VeluneCard(
          child: Wrap(spacing: 16, runSpacing: 16, children: [
            for (final entry in VeluneIcons.all.entries) VeluneIcon(entry.value, size: 24, label: entry.key),
          ]),
        ),
      ];
}
