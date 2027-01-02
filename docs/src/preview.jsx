// Example app page: a small shop back office built from every Velune UI component and icon.
import { useState } from "react";
import {
  AnnouncementBar, CopyButton, DateTimePicker, HeroBanner, ImagePositioner, LogoLoader, NotificationBell, Pager,
  Accordion, Alert, Avatar, AvatarGroup, Badge, BottomBar, Breadcrumb, Button, Calendar, Card, Carousel, Checkbox, Chip,
  CircularProgress, Combobox, ConfirmDialog, Countdown, CurrencyInput, DatePicker, DateRangePicker, EmptyState, Icon, IconButton,
  Input, List, Menu, Modal, MultiSelect, Navbar, OtpInput, Pagination, Progress, RadioGroup, Search, Select, Sheet, Sidebar,
  Skeleton, Slider, Spinner, StatCard, Stepper, Steps, Table, Tabs, Textarea, ThemeToggle, TimePicker, Toggle, Tooltip, Upload,
  iconNames, useToast,
  BarChart, ChatBubble, ColorPicker, CommandPalette, ContextMenu, Divider, DonutChart, Kbd, Lightbox, LineChart, PhoneInput, Popover, Rating, TagInput, Timeline, Tree, UploadList, Veil,
  FeatureListInput, FormSection, ImageField, Logo, MetaBadge, Reveal, SectionHeader, StatusToggleRow,
  AppSidebar, CtaBanner, FilterChips, Footer, IconLinkButton, LinkButton, ProductCard, ServiceCard, SiteNavbar, SortableList, TextLink, WorkCard,
} from "velune-ui";

const PEOPLE = ["Nadia Rahman", "Arlo Okafor", "Imani Moreau", "Budi Santoso", "Sari Dewi", "Dian Putri"];
const ORDERS = PEOPLE.map((name, i) => ({ id: `#${1042 - i}`, name, status: i % 3 === 1 ? "Pending" : "Paid", total: [125000, 48000, 310000, 76000, 92000, 154000][i] }));
const rupiah = (n) => `Rp ${n.toLocaleString("id-ID")}`;
const opts = (list) => list.map((v) => ({ value: v, label: v }));

const series = (rows) => rows.map(([label, value]) => ({ label, value }));

function Dashboard({ t }) {
  const [range, setRange] = useState("week");
  const [until] = useState(() => new Date(Date.now() + 5 * 3600e3));
  const [day, setDay] = useState(null);
  return (
    <>
      <Tabs label={t("Rentang", "Range")} variant="underline" value={range} onChange={setRange}
        items={[{ value: "day", label: t("Hari", "Day") }, { value: "week", label: t("Minggu", "Week") }, { value: "month", label: t("Bulan", "Month") }]} />
      <div className="pv-grid">
        <StatCard label={t("Omzet", "Revenue")} value="Rp 12,4 jt" change={8.2} icon="chart" />
        <StatCard label={t("Pesanan", "Orders")} value="318" change={-3} icon="cart" />
        <StatCard label={t("Pelanggan", "Customers")} value="1.204" change={12} icon="users" />
      </div>
      <Alert tone="warning" title={t("3 produk hampir habis", "3 products are running low")} />
      <Reveal>
        <SectionHeader eyebrow="Toko Lumen" title={t("Ringkasan hari ini", "Today at a glance")} badge={<MetaBadge icon="clock">{t("Buka", "Open")}</MetaBadge>} />
      </Reveal>
      <Card className="pv-stack">
        <h3><Icon name="chart" /> {t("Penjualan", "Sales")}</h3>
        <LineChart label={t("Penjualan per bulan", "Sales per month")} data={series([["Jan", 40], ["Feb", 55], ["Mar", 48], ["Apr", 72], ["May", 90]])} />
        <Divider label={t("Minggu ini", "This week")} />
        <div className="pv-split pv-even">
          <BarChart label={t("Pesanan per hari", "Orders per day")} data={series([["Mon", 12], ["Tue", 19], ["Wed", 8], ["Thu", 24], ["Fri", 30]])} />
          <DonutChart label={t("Cara bayar", "Payments")} data={series([["QRIS", 52], ["Cash", 28], ["Card", 20]])} />
        </div>
      </Card>
      <Card className="pv-stack">
        <h3><Icon name="lock" /> {t("Saldo toko", "Shop balance")}</h3>
        <Veil showLabel={t("Tampilkan", "Show")} hideLabel={t("Tutup", "Hide")}><h2>Rp 48.250.000</h2><small>BCA 8820 1145 903</small></Veil>
      </Card>
      <HeroBanner label={t("Sorotan", "Highlights")} slides={[
        { title: t("Menu baru", "New menu"), text: t("Es kopi aren", "Palm sugar coffee") },
        { title: t("Gratis ongkir", "Free delivery"), text: t("Minimal Rp 50.000", "From Rp 50,000") },
      ]} />
      <div className="pv-row"><LogoLoader src="logo.svg" size="sm" label={t("Menyinkronkan", "Syncing")} /> <small>{t("Menyinkronkan data", "Syncing data")}</small></div>
      <Carousel label="Promo" slides={[[t("Promo akhir tahun", "Year-end sale"), "star"], [t("Gratis ongkir", "Free delivery"), "send"]].map(([text, icon]) => (
        <Card key={text} className="pv-slide"><Icon name={icon} size={32} /><strong>{text}</strong></Card>
      ))} />
      <div className="pv-split">
        <div className="pv-stack pv-grow">
          <Card>
            <h3><Icon name="chart" /> {t("Target bulan ini", "Monthly target")}</h3>
            <div className="pv-rings">
              <figure><CircularProgress label={t("Penjualan", "Sales")} value={72} /><figcaption>{t("Penjualan", "Sales")}</figcaption></figure>
              <figure><CircularProgress label={t("Stok", "Stock")} value={45} variant="gauge" /><figcaption>{t("Stok", "Stock")}</figcaption></figure>
            </div>
            <Progress label={t("Gudang", "Storage")} value={64} variant="segmented" />
            <small>{t("Gudang terisi 64%", "Storage 64% full")}</small>
          </Card>
          <Card className="pv-center">
            <h3><Icon name="clock" /> {t("Flash sale berakhir", "Flash sale ends")}</h3>
            <Countdown until={until} labels={[t("hari", "days"), t("jam", "hours"), t("mnt", "min"), t("dtk", "sec")]} />
          </Card>
        </div>
        <Card>
          <h3><Icon name="calendar" /> {t("Jadwal", "Schedule")}</h3>
          <Calendar value={day} onChange={setDay} locale={t("id-ID", "en-US")} />
        </Card>
      </div>
    </>
  );
}

function Orders({ t }) {
  const toast = useToast();
  const [detail, setDetail] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [filters, setFilters] = useState(false);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");
  return (
    <>
      <AnnouncementBar closeLabel={t("Tutup", "Close")}>{t("Hari ini buka sampai jam 22.00", "Open until 10 pm today")}</AnnouncementBar>
      <div className="pv-tools">
        <NotificationBell label={t("Notifikasi", "Notifications")} items={[{ id: "1", title: t("Pembayaran masuk", "Payment received"), description: "Rp 48.000", unread: true }]} />
        <DateRangePicker label={t("Periode", "Period")} />
        <Button onClick={() => setFilters(true)}><Icon name="filter" /> Filter</Button>
        <Menu label={<><Icon name="more" /> {t("Aksi", "Actions")}</>} items={[
          { label: t("Unduh laporan", "Download report"), onSelect: () => toast({ title: t("Laporan diunduh", "Report downloaded"), tone: "success" }) },
          { label: t("Hapus draf", "Delete drafts"), danger: true, onSelect: () => setConfirm(true) },
        ]} />
      </div>
      <Steps current={1} steps={[t("Dibayar", "Paid"), t("Dikemas", "Packed"), t("Dikirim", "Shipped")]} />
      <Table caption={t("Pesanan", "Orders")} searchable searchLabel={t("Cari pesanan", "Search orders")} selectable pageSize={4} rowKey={(r) => r.id} rows={ORDERS.filter((o) => status === "all" || o.status === status)}
        columns={[
          { key: "id", label: "ID", sortable: true },
          { key: "name", label: t("Nama", "Name"), sortable: true },
          { key: "status", label: "Status", render: (r) => <Badge tone={r.status === "Paid" ? "success" : "warning"}>{r.status}</Badge> },
          { key: "total", label: "Total", sortable: true, render: (r) => rupiah(r.total) },
        ]} />
      <h2 className="pv-title">{t("Terbaru", "Latest")}</h2>
      <List label={t("Terbaru", "Latest")} items={ORDERS.slice((page - 1) * 3, page * 3).map((o) => ({
        key: o.id, title: o.name, description: `${o.id} · ${rupiah(o.total)}`, leading: <Avatar name={o.name} size="sm" />,
        trailing: <Icon name="right" />, onClick: () => setDetail(true),
      }))} />
      <div className="pv-pager"><Pagination page={page} count={Math.ceil(ORDERS.length / 3)} onChange={setPage} /></div>
      <Modal open={detail} onClose={() => setDetail(false)} title={t("Detail pesanan", "Order details")} closeLabel={t("Tutup", "Close")}>
        <CopyButton size="sm" text="BCA 8820 1145 903" label={t("Salin rekening", "Copy account")} copiedLabel={t("Tersalin", "Copied")} />
        <Pager page={page} pageSize={3} total={ORDERS.length} onPageChange={setPage} />
        <p><Icon name="pin" /> Jl. Melati 12, Medan</p>
        <p><Icon name="phone" /> 0812-0000-0000</p>
      </Modal>
      <Sheet side="right" open={filters} onClose={() => setFilters(false)} title="Filter" closeLabel={t("Tutup", "Close")}>
        <RadioGroup label="Status" value={status} onChange={setStatus}
          options={[{ value: "all", label: t("Semua", "All") }, { value: "Paid", label: "Paid" }, { value: "Pending", label: "Pending" }]} />
        <Button variant="primary" onClick={() => setFilters(false)}>{t("Terapkan", "Apply")}</Button>
      </Sheet>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} danger title={t("Hapus semua draf?", "Delete all drafts?")}
        confirmLabel={t("Hapus", "Delete")} cancelLabel={t("Batal", "Cancel")} onConfirm={() => toast({ title: t("Draf dihapus", "Drafts deleted") })} />
      <div className="pv-split pv-even">
        <Card className="pv-stack">
          <h3><Icon name="clock" /> {t("Riwayat", "History")}</h3>
          <Timeline items={[{ title: t("Dipesan", "Ordered"), time: "09:12", icon: "cart", tone: "success" }, { title: t("Dikemas", "Packed"), time: "10:40", icon: "check", tone: "success" }, { title: t("Diantar", "On the way"), time: "11:05", icon: "send" }]} />
        </Card>
        <Card className="pv-stack">
          <Popover label={t("Info kurir", "Courier info")}><strong>Budi</strong><br />B 1234 VL</Popover>
          <ContextMenu items={[{ label: t("Cetak", "Print"), onSelect: () => toast({ title: t("Dicetak", "Printed"), tone: "success" }) }]}>
            <Card variant="outline">{t("Klik kanan di sini", "Right click here")}</Card>
          </ContextMenu>
        </Card>
      </div>
    </>
  );
}

const art = (from, to, alt) => ({ alt, src: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480"><linearGradient id="g" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient><rect width="640" height="480" fill="url(#g)"/></svg>`)}` });

function Products({ t }) {
  const toast = useToast();
  const [files, setFiles] = useState([]);
  const [tags, setTags] = useState(["Kopi", "Favorit"]);
  const [saving, setSaving] = useState(false);
  const save = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => { setSaving(false); toast({ title: t("Produk disimpan (contoh)", "Product saved (demo)"), tone: "success" }); }, 900);
  };
  return (
    <form className="pv-stack" onSubmit={save} onReset={() => { setFiles([]); setTags([]); }}>
      <Card className="pv-form">
        <h3 className="pv-wide"><Icon name="tag" /> {t("Produk baru", "New product")}</h3>
        <div className="pv-wide"><Input label={t("Nama produk", "Product name")} /></div>
        <div className="pv-wide"><Textarea label={t("Deskripsi", "Description")} /></div>
        <CurrencyInput label={t("Harga", "Price")} defaultValue={25000} />
        <Select label={t("Kategori", "Category")} placeholder={t("Pilih", "Choose")} options={opts(["Minuman", "Makanan", "Lainnya"])} />
        <Combobox label={t("Pemasok", "Supplier")} options={opts(["CV Sumber Rasa", "PT Tani Jaya", "UD Maju"])} />
        <MultiSelect label={t("Varian", "Variants")} options={opts(["Panas", "Dingin", "Less sugar"])} />
        <DatePicker label={t("Tayang mulai", "Available from")} />
        <TimePicker label={t("Jam buka", "Opens at")} />
        <DateTimePicker label={t("Jadwal tayang", "Publish at")} />
        <div className="pv-wide"><ImagePositioner src="social-preview.png" alt={t("Foto produk", "Product photo")} label={t("Posisi foto", "Photo position")} /></div>
        <div className="pv-row">{t("Stok awal", "Opening stock")} <Stepper label={t("Stok", "Stock")} defaultValue={10} /></div>
        <Slider label={t("Diskon", "Discount")} defaultValue={10} max={70} format={(v) => `${v}%`} />
        <div className="pv-row pv-wide">
          {tags.map((tag) => <Chip key={tag} removeLabel={`${t("Hapus", "Remove")} ${tag}`} onRemove={() => setTags(tags.filter((x) => x !== tag))}>{tag}</Chip>)}
        </div>
        <div className="pv-wide"><Upload label={t("Foto produk", "Product photo")} hint={t("Tidak diunggah, hanya contoh", "Not uploaded, demo only")} accept="image/*" multiple onFiles={setFiles} /></div>
        {files.length > 0 && <div className="pv-row pv-wide">{files.map((f) => <Chip key={f.name}><Icon name="image" size={14} />{f.name}</Chip>)}</div>}
        <div className="pv-row pv-wide pv-options">
          <Toggle label={t("Tampilkan di toko", "Show in shop")} defaultChecked />
          <Checkbox label={t("Kena pajak", "Taxable")} />
        </div>
        <div className="pv-wide"><TagInput label={t("Kata kunci", "Keywords")} placeholder={t("Ketik lalu Enter", "Type, then Enter")} defaultValue={["arabika"]} /></div>
        <ColorPicker label={t("Warna label", "Label color")} />
        <div>{t("Nilai pembeli", "Buyer rating")}<br /><Rating label={t("Nilai pembeli", "Buyer rating")} value={4} readOnly /></div>
        <div className="pv-wide"><UploadList files={[{ name: "menu.pdf", progress: 100 }, { name: "poster.png", progress: 60 }]} /></div>
        <div className="pv-wide">
          <FormSection number={2} title={t("Tampilan di toko", "Storefront")} columns={2} size="sm">
            <ImageField label={t("Gambar sampul", "Cover image")} />
            <FeatureListInput label={t("Keunggulan", "Highlights")} defaultValue={["100% arabika"]} />
          </FormSection>
        </div>
        <div className="pv-wide"><Lightbox images={[art("#ffcf8a", "#ff9a8b", "Latte"), art("#9ad7e6", "#8a6fd1", "Cold brew"), art("#3fd0bd", "#c9c2ff", "Matcha")]} /></div>
        <div className="pv-row pv-wide pv-end">
          <Button type="reset" variant="ghost">Reset</Button>
          <Button type="submit" variant="primary" loading={saving}>{t("Simpan", "Save")}</Button>
        </div>
      </Card>
    </form>
  );
}

function Customers({ t }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const found = PEOPLE.filter((n) => n.toLowerCase().includes(query.toLowerCase()));
  const reload = () => { setLoading(true); setTimeout(() => setLoading(false), 1200); };
  return (
    <>
      <div className="pv-row">
        <div className="pv-fill"><Search label={t("Cari pelanggan", "Search customers")} value={query} onChange={(e) => setQuery(e.target.value)} /></div>
        <Tooltip text={t("Muat ulang", "Reload")}><IconButton label={t("Muat ulang", "Reload")} onClick={reload}><Icon name="refresh" /></IconButton></Tooltip>
      </div>
      <div className="pv-row"><AvatarGroup people={PEOPLE.map((name) => ({ name }))} /><small>{t("Pelanggan aktif", "Active customers")}</small></div>
      {loading ? (
        <Card className="pv-stack"><div className="pv-row"><Spinner label="Loading" /> {t("Memuat", "Loading")}</div><Skeleton height={44} /><Skeleton height={44} /></Card>
      ) : found.length ? (
        <List items={found.map((name) => ({ key: name, title: name, description: `${name.split(" ")[0].toLowerCase()}@contoh.id`, leading: <Avatar name={name} />, trailing: <Icon name="mail" /> }))} />
      ) : (
        <EmptyState title={t("Tidak ada pelanggan", "No customers")} action={<Button onClick={() => setQuery("")}>Reset</Button>} />
      )}
      <div className="pv-split pv-even">
        <Card className="pv-stack">
          <h3><Icon name="chat" /> {t("Obrolan", "Chat")}</h3>
          <ChatBubble author="Nadia" time="09:12">{t("Pesanan saya sudah siap?", "Is my order ready?")}</ChatBubble>
          <ChatBubble side="out" time="09:13">{t("Sedang diantar!", "On its way!")}</ChatBubble>
          <PhoneInput label="WhatsApp" />
        </Card>
        <Card className="pv-stack">
          <h3><Icon name="folder" /> {t("Dokumen", "Documents")}</h3>
          <Tree label={t("Dokumen", "Documents")} nodes={[{ id: "inv", label: "Invoice", children: [{ id: "a", label: "1042.pdf" }, { id: "b", label: "1041.pdf" }] }, { id: "c", label: "harga.xlsx" }]} />
        </Card>
      </div>
    </>
  );
}

// The demo's links stay on this page.
const Stay = ({ onClick, ...props }) => <a {...props} onClick={(e) => { e.preventDefault(); onClick?.(e); }} />;

/** How the shop's public website could look. */
function Website({ t }) {
  const [kind, setKind] = useState("all");
  const [works, setWorks] = useState([{ id: "latte", title: "Latte" }, { id: "matcha", title: "Matcha" }]);
  const links = [{ href: "#menu", label: "Menu", icon: <Icon name="coffee" /> }, { href: "#about", label: t("Tentang", "About"), icon: <Icon name="info" /> }];
  return (
    <>
      <h2 className="pv-title">{t("Website toko", "Shop website")}</h2>
      <SiteNavbar logo={<Logo size="sm" src="logo.svg" text="Toko Lumen" />} links={links} current="#menu" linkAs={Stay}
        menuLabel={t("Menu toko", "Shop menu")} closeLabel={t("Tutup", "Close")} cta={<LinkButton size="sm" variant="primary" href="#/preview">{t("Pesan", "Order")}</LinkButton>} />
      <FilterChips label={t("Jenis", "Kind")} value={kind} onChange={setKind}
        options={[{ value: "all", label: t("Semua", "All"), count: 2 }, { value: "drink", label: t("Minuman", "Drinks"), count: 2 }]} />
      <div className="pv-split pv-even">
        <ProductCard image={<img {...art("#ffcf8a", "#ff9a8b", "Latte")} />} badge={<Badge tone="success">{t("Baru", "New")}</Badge>} title="Latte"
          price="Rp 25.000" originalPrice="Rp 32.000" actions={<Button variant="primary">{t("Pesan", "Order")}</Button>} />
        <ServiceCard icon={<Icon name="truck" size={24} />} title={t("Antar ke rumah", "Home delivery")} features={[t("Cepat", "Fast"), t("Hangat", "Warm")]}
          action={<IconLinkButton href="#/preview" label={t("Beranda", "Home")}><Icon name="arrowRight" /></IconLinkButton>} />
      </div>
      <WorkCard href="#/preview" image={<img {...art("#9ad7e6", "#8a6fd1", "")} />} category={t("Cerita", "Story")} title={t("Dari kebun ke cangkir", "From farm to cup")} />
      <SortableList label={t("Urutan menu", "Menu order")} items={works} onChange={setWorks} upLabel={t("Naikkan", "Move up")} downLabel={t("Turunkan", "Move down")} />
      <AppSidebar menuLabel={t("Menu admin", "Admin menu")} label={t("Menu admin", "Admin menu")} groups={[{ label: "Toko", items: links }]} current="#menu" linkAs={Stay} closeLabel={t("Tutup", "Close")} />
      <CtaBanner title={t("Mampir hari ini", "Visit today")} actions={<><Button variant="primary">{t("Pesan", "Order")}</Button><Button>{t("Lihat menu", "See menu")}</Button></>} />
      <Footer logo={<Logo size="sm" src="logo.svg" text="Toko Lumen" />} links={links} linkAs={Stay} copyright="© 2026 Toko Lumen" />
    </>
  );
}

function Settings({ t, shopIcon, setShopIcon }) {
  return (
    <>
    <div className="pv-split pv-even">
      <Card className="pv-stack">
        <h3><Icon name="settings" /> {t("Akun", "Account")}</h3>
        <Logo size="sm" src="logo.svg" text="Toko Lumen" />
        <StatusToggleRow title={t("Toko buka", "Shop open")} description={t("Pembeli bisa memesan", "Customers can order")} defaultChecked />
        <Input label="Email" type="email" defaultValue="toko@contoh.id" />
        <Input label={t("Kata sandi baru", "New password")} type="password" autoComplete="new-password" />
        <DatePicker label={t("Tanggal lahir", "Date of birth")} birthDate />
        <div><small>{t("Kode verifikasi", "Verification code")}</small><br /><OtpInput label={t("Kode verifikasi", "Verification code")} /></div>
        <ThemeToggle label="Mode" labels={{ light: t("Terang", "Light"), dark: t("Gelap", "Dark"), system: t("Sistem", "System") }} />
        <TextLink href="#/theme">{t("Atur warna dan bentuk di halaman Tema", "Change colors and shape on the Theme page")}</TextLink>
      </Card>
      <div className="pv-stack">
      <Card className="pv-stack">
        <h3><Icon name="grid" /> {t("Icon toko", "Shop icon")}</h3>
        <small>{t("Pilih dari seluruh icon Velune UI.", "Pick from every Velune UI icon.")}</small>
        <div className="pv-icons">
          {iconNames.map((n) => (
            <IconButton key={n} size="sm" label={n} variant={n === shopIcon ? "primary" : "ghost"} aria-pressed={n === shopIcon} onClick={() => setShopIcon(n)}>
              <Icon name={n} />
            </IconButton>
          ))}
        </div>
      </Card>
      <Accordion items={[
        { title: t("Apakah data disimpan?", "Is data saved?"), content: t("Tidak. Halaman ini hanya contoh.", "No. This page is only a demo.") },
        { title: t("Bisa dipakai di project saya?", "Can I use this in my project?"), content: t("Bisa, semua dari package velune-ui.", "Yes, it all comes from the velune-ui package.") },
      ]} />
      </div>
    </div>
    <Website t={t} />
    </>
  );
}

const PAGES = { home: Dashboard, orders: Orders, products: Products, customers: Customers, settings: Settings };

export function Preview({ t }) {
  const [page, setPage] = useState("home");
  const [shopIcon, setShopIcon] = useState("home");
  const [commands, setCommands] = useState(false);
  const items = [["home", t("Beranda", "Home"), "home"], ["orders", t("Pesanan", "Orders"), "cart"], ["products", t("Produk", "Products"), "tag"],
    ["customers", t("Pelanggan", "Customers"), "users"], ["settings", t("Atur", "Settings"), "settings"]]
    .map(([value, label, icon]) => ({ value, label, icon: <Icon name={icon} /> }));
  const title = items.find((i) => i.value === page).label;
  const Page = PAGES[page];
  return (
    <>
      <h1>{t("Contoh halaman", "Example page")}</h1>
      <p>{t("Aplikasi toko contoh yang memakai semua komponen dan icon. Ikut tema yang kamu atur.", "A sample shop app using every component and icon. It follows your theme.")}</p>
      <div className="pv">
        <Navbar brand={<><Icon name={shopIcon} size={22} variant="duotone" /> Toko Lumen</>}>
          <IconButton size="sm" variant="ghost" label={t("Perintah (Ctrl+K)", "Commands (Ctrl+K)")} onClick={() => setCommands(true)}><Icon name="search" /></IconButton>
          <ThemeToggle variant="button" size="sm" />
          <IconButton size="sm" variant="ghost" label={t("Notifikasi", "Notifications")}><Icon name="bell" /></IconButton>
          <Avatar name="Filo Toko" size="sm" />
        </Navbar>
        <CommandPalette open={commands} onOpen={() => setCommands(true)} onClose={() => setCommands(false)} label={t("Perintah", "Commands")} placeholder={t("Ketik perintah", "Type a command")}
          items={items.map((i) => ({ label: `${t("Buka", "Open")} ${i.label}`, onSelect: () => setPage(i.value) }))} />
        <div className="pv-row"><Kbd>Ctrl K</Kbd><small>{t("untuk perintah cepat", "for quick commands")}</small></div>
        <div className="pv-body">
          <div className="pv-side"><Sidebar label="Menu" items={items} value={page} onChange={setPage} /></div>
          <div className="pv-main">
            <Breadcrumb items={[{ label: "Toko Lumen", href: "#/preview" }, { label: title }]} />
            <div className="pv-stack page" key={page}><Page {...{ t, shopIcon, setShopIcon }} /></div>
          </div>
        </div>
        <div className="pv-bottom"><BottomBar label="Menu" items={items} value={page} onChange={setPage} /></div>
      </div>
    </>
  );
}
