# Changelog

## 0.18.0 - 2027-01-02

### Ditambah

- velune_ui untuk Flutter (Android dan iOS): tema ikut device, efek kaca, 400 icon, form, navigasi, overlay, dan komponen tampilan

### Diperbarui

- Website: pilihan Next.js atau Flutter di halaman utama dan halaman Pasang

## 0.17.0 - 2027-01-02

### Ditambah

- 27 icon media sosial (Instagram, WhatsApp, LinkedIn, Threads, dan lainnya); icon github sekarang logo GitHub
- velune-motion 0.1.0, paket terpisah: pegas, animasi masuk dan keluar, gerakan, drag, dan layout animation

### Diperbarui

- Tabs tidak lagi menampilkan kotak samar di belakang pil di Safari
- Website: pilihan di halaman Icon jadi dropdown di HP

## 0.16.0 - 2027-01-02

### Ditambah

- ImagePositioner: geser dan zoom posisi foto
- Pager: rentang data, baris per halaman, dan nomor halaman
- CopyButton, DateTimePicker, NotificationBell, AnnouncementBar
- HeroBanner dan autoPlay di Carousel, dengan tombol jeda
- LogoLoader: logo sendiri sebagai loader beranimasi

## 0.15.0 - 2027-01-02

### Ditambah

- ThemeToggle variant="switch": switch geser matahari dan bulan

## 0.14.1 - 2027-01-01

### Diperbarui

- Tinggi kontrol disamakan (36, 44, 52): Chip, FilterChips, Pagination, Tabs, Stepper, Carousel, dan Badge di samping tombol

## 0.14.0 - 2026-12-28

### Ditambah

- 96 icon baru, total 374: toko, file dan editor, makanan, perjalanan, kesehatan, akun, dev, cuaca
- Sentuhan khas Velune di icon: glass (bawaan), print, both, atau none lewat prop touch

### Diperbarui

- Semua icon, termasuk yang di dalam komponen, kini tampil dengan kepingan kaca; pakai touch="none" untuk yang polos
- Latar di belakang Modal, Sheet, ConfirmDialog, dan CommandPalette kini blur
- Toast tidak lagi membuat halaman error saat dialognya hilang bersamaan

## 0.13.0 - 2026-12-26

### Ditambah

- Komponen baru: LinkButton, TextLink, FilterChips, SortableList, AppSidebar, SiteNavbar, Footer, ProductCard, ServiceCard, WorkCard, CtaBanner
- makeTheme: warna latar, glass, pop, aksen mode gelap, font var(). data-theme bisa mengunci satu area
- Modal/Sheet: header, footer, padded. ConfirmDialog: loading. Textarea: showCount. Upload: disabled, loading, actions. FormSection: action
- 205 icon baru, total 276
- 3 gaya gambar tangan untuk semua icon: doodle, sketch, dan marker

### Diperbarui

- Toast tampil di atas Modal dan Sheet; judul tetap tebal bersama Tailwind; Table menerima interface

## 0.12.0 - 2026-12-26

### Ditambah

- 8 component baru: SectionHeader, Reveal, Logo, MetaBadge, FeatureListInput, ImageField, StatusToggleRow, FormSection
- Button: fullWidth, leftIcon, rightIcon, variant outline dan accent. Badge: tone info dan accent, uppercase, mono
- Table: kolom aksi, klik baris, loading, dan tampilan kosong. Select menerima <option>. Toast tanpa tombol tutup
- Card: gambar, judul, footer, mendatar, tint, dan link

### Diperbarui

- Modal dan Sheet: tombol tutup bawaan (hideClose), judul opsional dengan ariaLabel, maxWidth, scrollable, halaman terkunci saat terbuka
- Perhatian: className pada Select sekarang untuk kotak pilihannya; layout memakai wrapperClassName

## 0.11.0 - 2026-12-26

### Ditambah

- Veil, component khas Velune: isi sensitif di balik kaca buram dengan lensa bulan untuk mengintip
- 17 component baru: Popover, ContextMenu, CommandPalette, Divider, Kbd, Rating, TagInput, ColorPicker, PhoneInput, Timeline, Tree, BarChart, LineChart, DonutChart, Lightbox, ChatBubble, UploadList
- Pilihan tebal icon: regular, medium, bold, heavy

## 0.10.0 - 2026-12-26

### Diperbarui

- Nama baru: Velune UI. Ganti import ke velune-ui, variabel --lucid-* jadi --velune-*, class lu-* jadi vl-*, data-lucid-blur jadi data-velune-blur
- Logo baru: bulan di balik kaca buram
- Lisensi MIT

## 0.9.0 - 2026-12-26

### Ditambah

- Icon gaya duotone glass untuk semua icon: variant="duotone"
- Website: pilihan gaya di halaman Icon

## 0.8.1 - 2026-12-26

### Diperbarui

- Kalender tidak meluber di kartu sempit; icon di Navbar, tombol hapus Chip, dan kolom centang Table lebih rapi
- Website: tata letak halaman contoh dirapikan

## 0.8.0 - 2026-12-26

### Ditambah

- makeTheme: warna terang dan gelap otomatis dari satu warna, sudut, kepadatan, font, blur
- ThemeToggle, useThemeMode, themeScript, icon monitor
- Website: halaman contoh aplikasi toko yang memakai semua komponen dan icon

### Diperbarui

- Website: halaman Tema baru, berlaku ke seluruh website dan tersimpan

## 0.7.2 - 2026-12-26

### Diperbarui

- Table: pindah halaman dan perubahan jumlah baris kini beranimasi halus

## 0.7.1 - 2026-12-26

### Diperbarui

- Select dan pilihan bulan/tahun memakai dropdown glass sendiri, bukan bawaan browser

## 0.7.0 - 2026-12-26

### Ditambah

- CurrencyInput (Rupiah), TimePicker, MultiSelect
- DateRangePicker, StatCard, List

### Diperbarui

- Table: pencarian, pilih baris, dan halaman

## 0.6.0 - 2026-12-26

### Ditambah

- Paket icon Lucid UI (arah, aksi, status, orang, objek, media)
- Icon: prop strokeWidth dan label, daftar iconNames
- Website: halaman Icon dengan pencarian dan salin kode

## 0.5.0 - 2026-12-26

### Ditambah

- Ukuran sm, md, lg untuk komponen
- Variant baru: Spinner, Progress, CircularProgress, Card, Badge, Chip, Alert, Tabs, Accordion, Steps, Table, Countdown, serta bentuk Avatar

### Diperbarui

- Latar Modal lebih pekat agar mudah dibaca
- Website: kode tampil dalam popup, demo Upload menerima semua file, pilihan ukuran

## 0.4.0 - 2026-12-26

### Ditambah

- DatePicker dan Calendar: mode birthDate dengan pilihan bulan dan tahun
- Animasi buka tutup Accordion, popup, dialog, toast, kalender, dan urutan Table

### Diperbarui

- Tanggal lampau tidak bisa dipilih (Calendar, DatePicker, Input date), kecuali tanggal lahir
- Item aktif Tabs, BottomBar, Sidebar, dan Pagination lebih jelas, dengan sorotan yang bergeser halus

## 0.3.0 - 2026-12-26

### Ditambah

- Website: animasi transisi, loading, dan lazy loading komponen
- Website: halaman Pasang

### Diperbarui

- Website: logo di bar atas, kartu komponen sejajar, home satu layar

## 0.2.0 - 2026-12-26

### Ditambah

- Tombol lihat/sembunyikan password dengan ikon mata

### Diperbarui

- Input email: keyboard email, autofill, dan cek format
- Input password: terbaca oleh password manager

## 0.1.0 - 2026-12-26

### Ditambah

- Tombol: glass, primary, danger, ghost, ikon, 3 ukuran, loading
- Form: Input, Textarea, Search, Select, Combobox, Checkbox, Radio, Toggle, Slider, Stepper, OTP, Upload
- Overlay: Modal, Confirm dialog, Sheet/Drawer, Menu, Tooltip
- Feedback: Toast, Alert, Spinner, Skeleton, Empty state, Progress
- Navigasi: Navbar, Bottom bar, Sidebar, Tabs, Breadcrumb, Pagination, Steps, Accordion
- Data: Calendar, Date picker, Table dengan sorting
- Tampilan: Card, Avatar, Badge, Chip, Carousel, Countdown
- Light/dark mengikuti perangkat, warna aksen, blur bisa dimatikan
- Website: contoh komponen, pencarian, tema, ID/EN
