/// One icon of the pack: its line path and the filled shape behind it, on a 24 by 24 grid.
class VeluneIconData {
  const VeluneIconData(this.path, this.back, {this.social = false});

  final String path;
  final String back;

  /// Brand marks take no touch unless asked, so their shape stays recognisable.
  final bool social;
}
