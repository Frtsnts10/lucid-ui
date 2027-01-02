import { useRef, useState } from "react";
import { motion, Presence, Stagger } from "velune-motion";
import {
  Accordion, Alert, Avatar, AvatarGroup, Badge, BottomBar, Breadcrumb, Button, Calendar, Card, Carousel, Checkbox, Chip,
  CircularProgress, Combobox, ConfirmDialog, Countdown, CurrencyInput, DatePicker, DateRangePicker, List, MultiSelect, StatCard, TimePicker, EmptyState, Icon, IconButton, Input, Menu, Modal, Navbar,
  OtpInput, Pagination, Progress, RadioGroup, Search, Select, Sheet, Sidebar, Skeleton, Slider, Spinner, Stepper, Steps,
  Table, Tabs, Textarea, Toggle, Tooltip, Upload, useToast,
  BarChart, ChatBubble, ColorPicker, CommandPalette, ContextMenu, Divider, DonutChart, Kbd, Lightbox, LineChart, PhoneInput, Popover, Rating, TagInput, Timeline, Tree, UploadList, Veil,
  FeatureListInput, FormSection, ImageField, Logo, MetaBadge, Reveal, SectionHeader, StatusToggleRow,
  AppSidebar, CtaBanner, FilterChips, Footer, IconLinkButton, LinkButton, ProductCard, ServiceCard, SiteNavbar, SortableList, TextLink, WorkCard, ThemeToggle,
  AnnouncementBar, CopyButton, DateTimePicker, HeroBanner, ImagePositioner, LogoLoader, NotificationBell, Pager, positionStyle } from "velune-ui";

// @demo Button | Tombol|Buttons | Variant, ukuran, dan status loading.|Variants, sizes and loading state.
export function ButtonDemo() {
  return (
    <div className="demo-row">
      <Button>Glass</Button>
      <Button variant="primary">Primary</Button>
      <Button variant="danger">Delete</Button>
      <Button variant="ghost">Ghost</Button>
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
      <Button loading>Saving</Button>
      <Button variant="outline" leftIcon={<Icon name="download" />}>Outline</Button>
      <Button variant="accent" rightIcon={<Icon name="send" />}>Accent</Button>
      <Button variant="primary" fullWidth>Full width</Button>
    </div>
  );
}

// @demo IconButton | Tombol|Buttons | Tombol ikon; label wajib untuk pembaca layar.|Icon button; the label is required for screen readers.
export function IconButtonDemo() {
  return (
    <div className="demo-row">
      <IconButton label="Add"><Icon name="plus" /></IconButton>
      <IconButton label="Search" variant="primary"><Icon name="search" /></IconButton>
      <IconButton label="Close" variant="ghost"><Icon name="x" /></IconButton>
    </div>
  );
}

// @demo Input | Form|Forms | Email dicek formatnya, password punya tombol lihat.|Email format is checked; password has a show button.
export function InputDemo() {
  return (
    <>
      <Input label="Email" type="email" placeholder="hi@velune.app" />
      <Input label="Password" type="password" />
      <Input label="Username" size="sm" error="Min. 3 characters" />
    </>
  );
}

// @demo Textarea | Form|Forms | Teks panjang.|Multi-line text.
export function TextareaDemo() {
  return <Textarea label="Notes" maxLength={140} showCount />;
}

// @demo Search | Form|Forms | Kolom pencarian.|Search field.
export function SearchDemo() {
  return <Search label="Search files" />;
}

// @demo Select | Form|Forms | Dropdown glass; bisa dipakai dengan keyboard.|A glass dropdown that works with the keyboard.
export function SelectDemo() {
  return (
    <>
      <Select label="City" placeholder="Choose" options={[{ value: "mdn", label: "Medan" }, { value: "jkt", label: "Jakarta" }]} />
      <Select label="Plan">
        <optgroup label="Monthly">
          <option value="free">Free</option>
          <option value="pro">Pro</option>
          <option value="team" disabled>Team (soon)</option>
        </optgroup>
      </Select>
    </>
  );
}

// @demo Combobox | Form|Forms | Pilihan yang bisa dicari.|Searchable select.
export function ComboboxDemo() {
  return (
    <>
      <Combobox label="Fruit" options={["Apple", "Banana", "Mango", "Orange"].map((f) => ({ value: f, label: f }))} />
    </>
  );
}

// @demo Checkbox | Form|Forms | Kotak centang.|Checkbox.
export function CheckboxDemo() {
  return <Checkbox label="Remember me" defaultChecked />;
}

// @demo RadioGroup | Form|Forms | Pilih satu.|Pick one.
export function RadioGroupDemo() {
  return <RadioGroup label="Plan" defaultValue="free" options={[{ value: "free", label: "Free" }, { value: "pro", label: "Pro" }]} />;
}

// @demo Toggle | Form|Forms | Saklar nyala/mati.|On/off switch.
export function ToggleDemo() {
  return <Toggle label="Wi-Fi" defaultChecked />;
}

// @demo Slider | Form|Forms | Geser untuk memilih nilai.|Drag to pick a value.
export function SliderDemo() {
  return <Slider label="Glass tint" defaultValue={52} format={(v) => `${v}%`} />;
}

// @demo Stepper | Form|Forms | Tambah dan kurang angka.|Increase or decrease a number.
export function StepperDemo() {
  return <Stepper label="Quantity" defaultValue={2} min={0} max={5} />;
}

// @demo OtpInput | Form|Forms | Kode verifikasi; bisa ditempel.|Verification code; paste works.
export function OtpDemo() {
  return <OtpInput label="Verification code" />;
}

// @demo Upload | Form|Forms | Klik atau seret file. Validasi ulang di server.|Click or drop files. Validate again on the server.
export function UploadDemo() {
  const [files, setFiles] = useState([]);
  return (
    <>
      <Upload label="Drop files to upload" hint="Any file, max 10 MB each" multiple maxSize={10 * 1024 * 1024}
        onFiles={setFiles} onReject={(f) => setFiles(f.map((x) => ({ name: `${x.name} is too large`, size: x.size })))} />
      {files.map((f) => <Chip key={f.name}>{f.name} · {Math.ceil(f.size / 1024)} KB</Chip>)}
    </>
  );
}

// @demo CurrencyInput | Form|Forms | Angka rupiah dengan pemisah ribuan.|Money amount with thousands separators.
export function CurrencyInputDemo() {
  const [price, setPrice] = useState(1250000);
  return (
    <>
      <CurrencyInput label="Price" value={price} onChange={setPrice} />
      <small>{price ?? "-"}</small>
    </>
  );
}

// @demo TimePicker | Form|Forms | Pilih jam dan menit.|Pick hours and minutes.
export function TimePickerDemo() {
  return <TimePicker label="Start time" />;
}

// @demo MultiSelect | Form|Forms | Pilih lebih dari satu, bisa dicari.|Pick several, with search.
export function MultiSelectDemo() {
  return (
    <>
      <MultiSelect label="Toppings" options={["Cheese", "Chocolate", "Matcha", "Peanut"].map((v) => ({ value: v, label: v }))} />
    </>
  );
}

// @demo DateRangePicker | Data|Data | Pilih tanggal mulai dan selesai.|Pick a start and an end date.
export function DateRangePickerDemo() {
  return <DateRangePicker label="Stay" />;
}

// @demo StatCard | Data|Data | Angka ringkasan dengan naik turunnya.|A headline number with its change.
export function StatCardDemo() {
  return (
    <>
      <StatCard label="Revenue" value="Rp 12,4 jt" change={8.2} hint="vs last month" icon="chart" />
      <StatCard label="Orders" value="318" change={-3} size="sm" />
    </>
  );
}

// @demo List | Data|Data | Daftar baris, bisa diklik.|Rows, optionally clickable.
export function ListDemo() {
  return (
    <List label="Recent orders" items={[
      { title: "Nadia Rahman", description: "2 items", leading: <Avatar name="Nadia Rahman" size="sm" />, trailing: <Badge tone="success">Paid</Badge>, onClick: () => {} },
      { title: "Arlo Okafor", description: "1 item", leading: <Avatar name="Arlo Okafor" size="sm" />, trailing: <Badge tone="warning">Pending</Badge>, onClick: () => {} },
    ]} />
  );
}

// @demo Modal | Overlay|Overlays | Dialog di tengah layar.|Centered dialog.
export function ModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Publish?"
        footer={<Button variant="primary" onClick={() => setOpen(false)}>Done</Button>}>
        {Array.from({ length: 12 }, (_, i) => <p key={i}>Change {i + 1}. The buttons below stay in place.</p>)}
      </Modal>
    </>
  );
}

// @demo ConfirmDialog | Overlay|Overlays | Konfirmasi sebelum aksi berisiko.|Confirm before a risky action.
export function ConfirmDialogDemo() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState("");
  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>Delete file</Button>
      <ConfirmDialog danger open={open} onClose={() => setOpen(false)} onConfirm={async () => { await new Promise((done) => setTimeout(done, 900)); setResult("Deleted"); }}
        title="Delete file?" description="This cannot be undone." confirmLabel="Delete" />
      <span>{result}</span>
    </>
  );
}

// @demo Sheet | Overlay|Overlays | Panel dari bawah atau samping.|Panel from the bottom or side.
export function SheetDemo() {
  // side stays put while closing, so the sheet slides back the way it came
  const [side, setSide] = useState("bottom");
  const [open, setOpen] = useState(false);
  const show = (from) => { setSide(from); setOpen(true); };
  return (
    <div className="demo-row">
      <Button onClick={() => show("bottom")}>Bottom sheet</Button>
      <Button onClick={() => show("right")}>Drawer</Button>
      <Sheet side={side} open={open} onClose={() => setOpen(false)} title="Filters">
        <Toggle label="Only mine" />
        <Button onClick={() => setOpen(false)}>Apply</Button>
      </Sheet>
    </div>
  );
}

// @demo Menu | Overlay|Overlays | Menu aksi.|Action menu.
export function MenuDemo() {
  const [picked, setPicked] = useState("");
  return (
    <>
      <Menu label="Actions" items={[
        { label: "Rename", onSelect: () => setPicked("Rename") },
        { label: "Delete", danger: true, onSelect: () => setPicked("Delete") },
      ]} />
      <span> {picked}</span>
    </>
  );
}

// @demo Tooltip | Overlay|Overlays | Keterangan saat hover atau fokus.|Hint on hover or focus.
export function TooltipDemo() {
  return (
    <div className="demo-row" style={{ paddingTop: 32 }}>
      <Tooltip text="Copy link"><Button>Hover me</Button></Tooltip>
    </div>
  );
}

// @demo Toast | Feedback|Feedback | Notifikasi singkat. Bungkus app dengan ToastProvider.|Short notice. Wrap your app in ToastProvider.
export function ToastDemo() {
  const toast = useToast();
  return (
    <div className="demo-row">
      <Button onClick={() => toast({ title: "Saved", tone: "success" })}>Show toast</Button>
      <Button onClick={() => toast({ title: "Copied", closable: false })}>Simple toast</Button>
    </div>
  );
}

// @demo Alert | Feedback|Feedback | Pesan di dalam halaman.|Inline message.
export function AlertDemo() {
  return (
    <>
      <Alert tone="success" title="Payment received">Invoice #12 is paid.</Alert>
      <Alert tone="danger" title="Upload failed" />
      <Alert tone="warning" variant="solid" title="Storage almost full" />
      <Alert variant="outline" title="New version available" />
    </>
  );
}

// @demo Spinner | Feedback|Feedback | Tanda sedang memuat.|Loading indicator.
export function SpinnerDemo() {
  return (
    <div className="demo-row">
      {["ring", "dots", "bars", "pulse"].map((v) => <Spinner key={v} variant={v} size="lg" label={v} />)}
    </div>
  );
}

// @demo Skeleton | Feedback|Feedback | Bayangan konten saat memuat.|Placeholder while loading.
export function SkeletonDemo() {
  return (
    <div className="demo-row">
      <Skeleton circle height={44} />
      <div style={{ flex: 1, display: "grid", gap: 8 }}>
        <Skeleton />
        <Skeleton width="60%" />
      </div>
    </div>
  );
}

// @demo EmptyState | Feedback|Feedback | Saat belum ada data.|When there is no data yet.
export function EmptyStateDemo() {
  return <EmptyState title="No projects" description="Create your first one." action={<Button variant="primary">New project</Button>} />;
}

// @demo Progress | Feedback|Feedback | Progres garis dan lingkaran.|Bar and circular progress.
export function ProgressDemo() {
  return (
    <>
      <Progress label="Uploading" value={25} />
      <Progress label="Syncing" variant="striped" value={60} />
      <Progress label="Steps done" variant="segmented" value={70} />
      <Progress label="Working" />
      <div className="demo-row">
        <CircularProgress label="Cloud space" value={84} />
        <CircularProgress label="Battery" variant="gauge" value={62} />
        <CircularProgress label="Connecting" size="sm" />
      </div>
    </>
  );
}

// @demo Navbar | Navigasi|Navigation | Bilah atas.|Top bar.
export function NavbarDemo() {
  return <Navbar brand="Lumen"><Button variant="ghost" size="sm">Docs</Button><Button size="sm">Sign in</Button></Navbar>;
}

// @demo BottomBar | Navigasi|Navigation | Navigasi bawah untuk HP.|Bottom navigation for phones.
export function BottomBarDemo() {
  const [page, setPage] = useState("home");
  return (
    <BottomBar label="Main" value={page} onChange={setPage}
      items={[{ value: "home", label: "Home" }, { value: "saved", label: "Saved" }, { value: "alerts", label: "Alerts" }]} />
  );
}

// @demo Sidebar | Navigasi|Navigation | Navigasi samping.|Side navigation.
export function SidebarDemo() {
  const [page, setPage] = useState("inbox");
  return (
    <Sidebar label="Workspace" value={page} onChange={setPage}
      items={[{ value: "inbox", label: "Inbox" }, { value: "projects", label: "Projects" }, { value: "settings", label: "Settings" }]} />
  );
}

// @demo Tabs | Navigasi|Navigation | Pindah tampilan.|Switch views.
export function TabsDemo() {
  const items = ["List", "Board", "Timeline"].map((v) => ({ value: v, label: v }));
  return (
    <>
      <Tabs label="View" items={items} />
      <Tabs label="Section" variant="underline" items={items} />
    </>
  );
}

// @demo Breadcrumb | Navigasi|Navigation | Jejak halaman.|Page trail.
export function BreadcrumbDemo() {
  return <Breadcrumb items={[{ label: "Home", href: "#/" }, { label: "Components", href: "#/components" }, { label: "Breadcrumb" }]} />;
}

// @demo Pagination | Navigasi|Navigation | Nomor halaman.|Page numbers.
export function PaginationDemo() {
  const [page, setPage] = useState(1);
  return <Pagination page={page} count={12} onChange={setPage} />;
}

// @demo Steps | Navigasi|Navigation | Langkah proses.|Process steps.
export function StepsDemo() {
  const steps = ["Account", "Profile", "Review"];
  return (
    <>
      <Steps current={1} steps={steps} />
      <Steps current={1} steps={steps} variant="dots" />
    </>
  );
}

// @demo Accordion | Navigasi|Navigation | Buka satu per satu.|One section open at a time.
export function AccordionDemo() {
  const items = [
    { title: "Can I theme the glass?", content: "Yes, with CSS variables." },
    { title: "Does it reduce motion?", content: "Yes, when the device asks." },
  ];
  return (
    <>
      <Accordion items={items} />
      <Accordion items={items} variant="separated" size="sm" />
    </>
  );
}

// @demo Calendar | Data|Data | Pilih tanggal; panah keyboard didukung.|Pick a date; arrow keys work.
export function CalendarDemo() {
  return <Calendar />;
}

// @demo DatePicker | Data|Data | Kalender tanpa tanggal lampau, kecuali tanggal lahir.|Calendar field; no past dates except a date of birth.
export function DatePickerDemo() {
  return (
    <>
      <DatePicker label="Due date" />
      <DatePicker label="Birth date" birthDate />
    </>
  );
}

// @demo Table | Data|Data | Klik judul kolom untuk mengurutkan.|Click a column header to sort.
export function TableDemo() {
  return (
    <Table caption="Members" variant="striped" searchable selectable pageSize={4} rowKey={(r) => r.name}
      columns={[
        { key: "name", label: "Name", sortable: true },
        { key: "status", label: "Status", render: (r) => <Badge tone={r.status === "Active" ? "success" : "neutral"}>{r.status}</Badge> },
        { key: "files", label: "Files", sortable: true },
      ]}
      rows={[
        { name: "Nadia", status: "Active", files: 9 },
        { name: "Arlo", status: "Invited", files: 120 },
        { name: "Imani", status: "Active", files: 30 },
        { name: "Budi", status: "Active", files: 45 },
        { name: "Sari", status: "Invited", files: 18 },
        { name: "Dian", status: "Active", files: 60 },
      ]}
      onRowClick={() => {}}
      actions={(r) => <IconButton size="sm" variant="ghost" label={`Edit ${r.name}`}><Icon name="edit" size={14} /></IconButton>} />
  );
}

// @demo Card | Tampilan|Display | Gambar, judul, aksi; tegak, mendatar, atau jadi link.|Media, heading, actions; stacked, side by side or a link.
export function CardDemo() {
  const art = (icon) => (
    <div style={{ display: "grid", placeItems: "center", color: "var(--velune-on-accent)", background: "linear-gradient(135deg, var(--velune-accent), var(--velune-accent-2))" }}>
      <Icon name={icon} size={28} />
    </div>
  );
  return (
    <>
      <Card media={art("star")} heading="Lumen lamp" description="Rp 420.000" href="#/components" />
      <Card layout="horizontal" size="sm" media={art("cart")} heading="Order #1042" description="2 items, paid" />
      <Card variant="tint" heading="Pro plan" description="200 GB and priority support."
        footer={<><Button variant="primary" size="sm">Upgrade</Button><Button size="sm">Later</Button></>} />
      <Card variant="solid" size="sm">Solid, plain</Card>
      <Card variant="outline" size="sm">Outline, plain</Card>
    </>
  );
}

// @demo Avatar | Tampilan|Display | Foto atau inisial.|Photo or initials.
export function AvatarDemo() {
  return (
    <div className="demo-row">
      <Avatar name="Imani Moreau" size="lg" />
      <Avatar name="Budi Sari" shape="square" />
      <AvatarGroup max={3} people={["Arlo Okafor", "Nadia Rahman", "Imani Moreau", "Budi", "Sari"].map((name) => ({ name }))} />
    </div>
  );
}

// @demo Badge | Tampilan|Display | Label status.|Status label.
export function BadgeDemo() {
  return <div className="demo-row"><Badge>Invited</Badge><Badge tone="success">Active</Badge><Badge tone="warning">Pending</Badge><Badge tone="danger">Blocked</Badge><Badge tone="success" variant="solid">Solid</Badge><Badge tone="warning" variant="outline">Outline</Badge><Badge tone="info">Info</Badge><Badge tone="accent">Accent</Badge><Badge uppercase mono>v0.12</Badge></div>;
}

// @demo Chip | Tampilan|Display | Label yang bisa dihapus.|Removable label.
export function ChipDemo() {
  const [tags, setTags] = useState(["Swift", "Glass"]);
  return (
    <div className="demo-row">
      {tags.map((t) => <Chip key={t} removeLabel={`Remove ${t}`} onRemove={() => setTags(tags.filter((x) => x !== t))}>{t}</Chip>)}
      <Chip variant="solid">Solid</Chip>
      <Chip variant="outline">Outline</Chip>
      <Button size="sm" onClick={() => setTags(["Swift", "Glass"])}>Reset</Button>
    </div>
  );
}

// @demo Carousel | Tampilan|Display | Geser atau pakai tombol.|Swipe or use the buttons.
export function CarouselDemo() {
  const slide = (from, to) => <div style={{ height: 150, background: `linear-gradient(135deg, ${from}, ${to})` }} />;
  return <Carousel label="Photos" slides={[slide("#7cc8ff", "#ffcf8a"), slide("#bba7ff", "#ffc2e2"), slide("#3fd0bd", "#c9c2ff")]} />;
}

// @demo Countdown | Tampilan|Display | Hitung mundur.|Countdown.
export function CountdownDemo() {
  const [until] = useState(() => new Date(Date.now() + 2 * 3600e3 + 14 * 60e3 + 25e3));
  return (
    <>
      <Countdown until={until} />
      <Countdown until={until} variant="plain" size="sm" />
    </>
  );
}

// @demo Veil | Khas Velune|Velune signature | Isi sensitif di balik kaca buram. Geser "bulan" untuk mengintip.|Sensitive content behind frosted glass. Drag the "moon" to peek.
export function VeilDemo() {
  return (
    <Veil>
      <small>Balance</small>
      <h2>Rp 48.250.000</h2>
      <small>Account 8820 1145 903</small>
    </Veil>
  );
}

// @demo Popover | Overlay|Overlays | Panel kecil berisi apa saja.|A small panel with any content.
export function PopoverDemo() {
  return (
    <>
      <Popover label="Details"><strong>Order #1042</strong><br />Paid with QRIS.</Popover>
    </>
  );
}

// @demo ContextMenu | Overlay|Overlays | Klik kanan atau tekan lama.|Right click or long press.
export function ContextMenuDemo() {
  const toast = useToast();
  return (
    <ContextMenu items={[{ label: "Rename", onSelect: () => toast({ title: "Rename" }) }, { label: "Delete", danger: true, onSelect: () => toast({ title: "Deleted", tone: "danger" }) }]}>
      <Card variant="outline">Right click here</Card>
    </ContextMenu>
  );
}

// @demo CommandPalette | Overlay|Overlays | Cari aksi dengan Ctrl+K.|Find actions with Ctrl+K.
export function CommandPaletteDemo() {
  const [open, setOpen] = useState(false);
  const toast = useToast();
  return (
    <>
      <div className="demo-row">
        <Button onClick={() => setOpen(true)}>Open commands</Button>
        <Kbd>Ctrl K</Kbd>
      </div>
      <CommandPalette open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)}
        items={[{ label: "New order", icon: "plus", onSelect: () => toast({ title: "New order" }) }, { label: "Settings", icon: "settings", onSelect: () => toast({ title: "Settings" }) }]} />
    </>
  );
}

// @demo Divider | Tampilan|Display | Garis pemisah, bisa berlabel.|Separator line, with an optional label.
export function DividerDemo() {
  return (
    <>
      <Divider />
      <Divider label="or" />
      <Divider label="Today" variant="dashed" />
    </>
  );
}

// @demo Kbd | Tampilan|Display | Tombol keyboard.|Keyboard key.
export function KbdDemo() {
  return <div className="demo-row"><Kbd>Ctrl</Kbd><Kbd>K</Kbd><Kbd size="lg">Enter</Kbd></div>;
}

// @demo Rating | Form|Forms | Bintang 1 sampai 5.|One to five stars.
export function RatingDemo() {
  return (
    <>
      <Rating label="Your rating" defaultValue={4} />
      <Rating label="Average" value={3} readOnly size="sm" />
    </>
  );
}

// @demo TagInput | Form|Forms | Ketik lalu Enter.|Type, then press Enter.
export function TagInputDemo() {
  return <TagInput label="Tags" defaultValue={["coffee", "new"]} placeholder="Add a tag" />;
}

// @demo ColorPicker | Form|Forms | Warna siap pakai atau bebas.|Swatches or any color.
export function ColorPickerDemo() {
  return <ColorPicker label="Accent" />;
}

// @demo PhoneInput | Form|Forms | Kode negara dan nomor.|Country code and number.
export function PhoneInputDemo() {
  const [phone, setPhone] = useState("");
  return (
    <>
      <PhoneInput label="WhatsApp" onChange={setPhone} />
      {phone && <small>{phone}</small>}
    </>
  );
}

// @demo UploadList | Feedback|Feedback | Daftar unggahan dengan progress.|Uploads with progress.
export function UploadListDemo() {
  const [files, setFiles] = useState([{ name: "menu.pdf", progress: 100 }, { name: "photo.jpg", progress: 62 }, { name: "video.mov", progress: 0, error: "Too large" }]);
  return <UploadList files={files} onRemove={(name) => setFiles(files.filter((f) => f.name !== name))} />;
}

// @demo Timeline | Data|Data | Riwayat kejadian.|History of events.
export function TimelineDemo() {
  return (
    <Timeline items={[
      { title: "Order placed", time: "09:12", icon: "cart", tone: "success" },
      { title: "Packed", time: "10:40", icon: "check", tone: "success" },
      { title: "On the way", description: "Courier: Budi", time: "11:05", icon: "send" },
    ]} />
  );
}

// @demo Tree | Data|Data | Folder dan file bertingkat.|Nested folders and files.
export function TreeDemo() {
  return (
    <Tree label="Files" nodes={[
      { id: "app", label: "app", children: [{ id: "page", label: "page.tsx" }, { id: "layout", label: "layout.tsx" }] },
      { id: "readme", label: "README.md" },
    ]} />
  );
}

// @demo BarChart | Data|Data | Grafik batang.|Bar chart.
export function BarChartDemo() {
  return <BarChart label="Sales per day" data={[["Mon", 12], ["Tue", 19], ["Wed", 8], ["Thu", 24], ["Fri", 30]].map(([label, value]) => ({ label, value }))} />;
}

// @demo LineChart | Data|Data | Grafik garis atau area.|Line or area chart.
export function LineChartDemo() {
  return <LineChart label="Visitors" data={[["Jan", 40], ["Feb", 55], ["Mar", 48], ["Apr", 72], ["May", 90]].map(([label, value]) => ({ label, value }))} />;
}

// @demo DonutChart | Data|Data | Porsi dari total.|Parts of a total.
export function DonutChartDemo() {
  return <DonutChart label="Payments" format={(v) => `${v}%`} data={[{ label: "QRIS", value: 52 }, { label: "Cash", value: 28 }, { label: "Card", value: 20 }]} />;
}

// @demo Lightbox | Tampilan|Display | Galeri dengan tampilan penuh.|Gallery with a full view.
export function LightboxDemo() {
  const art = (from, to) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480"><linearGradient id="g" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient><rect width="640" height="480" fill="url(#g)"/></svg>`)}`;
  return <Lightbox images={[{ src: art("#ffcf8a", "#ff9a8b"), alt: "Sunrise" }, { src: art("#9ad7e6", "#8a6fd1"), alt: "Dusk" }, { src: art("#3fd0bd", "#c9c2ff"), alt: "Lagoon" }]} />;
}

// @demo ChatBubble | Tampilan|Display | Pesan masuk dan keluar.|Incoming and outgoing messages.
export function ChatBubbleDemo() {
  return (
    <>
      <ChatBubble author="Nadia" time="09:12">Is the order ready?</ChatBubble>
      <ChatBubble side="out" time="09:13">On its way!</ChatBubble>
    </>
  );
}

// @demo SectionHeader | Tampilan|Display | Judul bagian dengan label kecil dan penjelasan.|Section title with an eyebrow and description.
export function SectionHeaderDemo() {
  return <SectionHeader align="center" badge={<Badge tone="info">New</Badge>} eyebrow="Our work" title="Built with care" description="A few projects we shipped this year." />;
}

// @demo Reveal | Tampilan|Display | Muncul halus saat di-scroll.|Fades in when scrolled into view.
export function RevealDemo() {
  const [run, setRun] = useState(0);
  return (
    <>
      <Button size="sm" onClick={() => setRun(run + 1)}>Replay</Button>
      <div key={run}>
        <Reveal><Chip>First</Chip></Reveal>
        <Reveal delay={150} direction="left"><Chip>Second</Chip></Reveal>
        <Reveal delay={300} direction="right"><Chip>Third</Chip></Reveal>
      </div>
    </>
  );
}

// @demo Logo | Tampilan|Display | Logo merek dan nama.|Brand mark and name.
export function LogoDemo() {
  return (
    <div className="demo-row">
      <Logo size="sm" src="logo.svg" text="Velune" />
      <Logo src="logo.svg" text="Velune" />
      <Logo size="lg" src="logo.svg" text="Velune" />
    </div>
  );
}

// @demo MetaBadge | Tampilan|Display | Ikon dan info singkat.|An icon with a short fact.
export function MetaBadgeDemo() {
  return (
    <div className="demo-row">
      <MetaBadge icon="tag">v0.12.0</MetaBadge>
      <MetaBadge icon="star" tone="warning">128</MetaBadge>
      <MetaBadge icon="lock" tone="info">Private</MetaBadge>
    </div>
  );
}

// @demo FeatureListInput | Form|Forms | Daftar fitur yang bisa diurutkan.|A feature list you can reorder.
export function FeatureListInputDemo() {
  return <FeatureListInput label="Features" placeholder="New feature" defaultValue={["Dark mode", "Fast search"]} />;
}

// @demo ImageField | Form|Forms | Satu gambar dengan pratinjau, ganti, dan hapus.|One picture with preview, replace and remove.
export function ImageFieldDemo() {
  return <ImageField label="Cover image" hint="Up to 2 MB" urlInput />;
}

// @demo StatusToggleRow | Form|Forms | Baris pengaturan dengan saklar.|A setting row with a switch.
export function StatusToggleRowDemo() {
  return (
    <>
      <StatusToggleRow title="Published" description="Visible to everyone" defaultChecked />
      <StatusToggleRow title="Show on home" description="Appears in the featured list" />
    </>
  );
}

// @demo FormSection | Form|Forms | Kartu bagian form bernomor.|A numbered form section.
export function FormSectionDemo() {
  return (
    <FormSection number={1} title="Basics" columns={2} size="sm" action={<Button size="sm" variant="ghost">Help</Button>}>
      <Input label="Name" />
      <Input label="Slug" />
    </FormSection>
  );
}

// @demo LinkButton | Tombol|Buttons | Tampil seperti tombol, bekerja sebagai link. Pakai as={Link} di Next.js.|Looks like a button, works as a link. Pass as={Link} in Next.js.
export function LinkButtonDemo() {
  return (
    <div className="demo-row">
      <LinkButton href="#/components" variant="primary">Open</LinkButton>
      <LinkButton href="https://github.com/Frtsnts10/velune-ui" target="_blank" rel="noreferrer" rightIcon={<Icon name="external" />}>GitHub</LinkButton>
      <IconLinkButton href="#/components" label="Home"><Icon name="home" /></IconLinkButton>
    </div>
  );
}

// @demo TextLink | Navigasi|Navigation | Link di dalam kalimat, ikon opsional.|A link inside a sentence, with an optional icon.
export function TextLinkDemo() {
  return <p>Read the <TextLink href="#/components">docs</TextLink> or see the <TextLink href="https://github.com/Frtsnts10/velune-ui" target="_blank" rel="noreferrer" rightIcon={<Icon name="external" size={14} />}>source</TextLink>.</p>;
}

// @demo FilterChips | Form|Forms | Saring dengan sekali klik, satu atau banyak.|Filter with one click, one or several.
export function FilterChipsDemo() {
  return (
    <>
      <FilterChips label="Category" defaultValue="all" options={[{ value: "all", label: "All", count: 12 }, { value: "web", label: "Website", count: 8 }, { value: "app", label: "App", count: 4 }]} />
      <FilterChips label="Tags" multiple defaultValue={["new"]} options={[{ value: "new", label: "New" }, { value: "sale", label: "Sale" }]} />
    </>
  );
}

// @demo SortableList | Data|Data | Daftar yang bisa diurutkan.|A list you can reorder.
export function SortableListDemo() {
  const [items, setItems] = useState([
    { id: 1, title: "Landing page", description: "Published" },
    { id: 2, title: "Online shop", description: "Draft" },
  ]);
  return <SortableList label="Works" onChange={setItems}
    items={items.map((x) => ({ ...x, thumbnail: <img src="logo.svg" alt="" />, actions: <IconButton size="sm" variant="ghost" label={`Edit ${x.title}`}><Icon name="edit" size={16} /></IconButton> }))} />;
}

// @demo AppSidebar | Navigasi|Navigation | Menu admin; di HP jadi drawer.|Admin menu, a drawer on phones.
export function AppSidebarDemo() {
  const [current, setCurrent] = useState("/home");
  // In Next.js: linkAs={Link} current={usePathname()}
  const [Stay] = useState(() => ({ href, onClick, ...props }) =>
    <a href={href} {...props} onClick={(e) => { e.preventDefault(); setCurrent(href); onClick?.(e); }} />);
  return <AppSidebar label="Admin" current={current} linkAs={Stay} header={<strong>Studio</strong>} footer={<small>v1.0</small>} groups={[
    { label: "Content", items: [{ href: "/home", label: "Dashboard", icon: <Icon name="home" /> }, { href: "/works", label: "Works", icon: <Icon name="briefcase" />, badge: <Badge>3</Badge> }] },
    { label: "Account", items: [{ href: "/settings", label: "Settings", icon: <Icon name="settings" /> }] },
  ]} />;
}

// @demo SiteNavbar | Navigasi|Navigation | Bar atas website; menu jadi drawer saat sempit.|Website top bar; the menu becomes a drawer when narrow.
export function SiteNavbarDemo() {
  return <SiteNavbar logo={<Logo src="logo.svg" text="Studio" />} current="#/components"
    links={[{ href: "#/components", label: "Work" }, { href: "#/icons", label: "Services" }]}
    cta={<Button size="sm" variant="primary">Contact</Button>} />;
}

// @demo Footer | Tampilan|Display | Penutup halaman.|Page footer.
export function FooterDemo() {
  return <Footer logo={<Logo src="logo.svg" text="Studio" />} description="Websites made with care."
    links={[{ href: "#/components", label: "Work" }, { href: "#/changelog", label: "News" }]} copyright="© 2026 Studio" />;
}

// @demo ProductCard | Tampilan|Display | Kartu produk dengan harga.|Product card with a price.
export function ProductCardDemo() {
  return <ProductCard image={<div style={{ background: "linear-gradient(135deg, #ffab91, #b8a4ff)" }} />} badge={<Badge tone="success">New</Badge>}
    title="Template kit" description="Ready to use pages." price="Rp 250.000" originalPrice="Rp 400.000"
    actions={<><Button variant="primary">Buy</Button><Button>Preview</Button></>} />;
}

// @demo ServiceCard | Tampilan|Display | Kartu layanan dengan daftar fitur.|Service card with a feature list.
export function ServiceCardDemo() {
  return <ServiceCard icon={<Icon name="code" size={24} />} title="Web development" description="From idea to launch."
    features={["Fast", "Responsive", "Easy to update"]} action={<Button variant="primary">Start</Button>} />;
}

// @demo WorkCard | Tampilan|Display | Kartu karya, seluruhnya bisa diklik.|Work card, clickable as a whole.
export function WorkCardDemo() {
  return <WorkCard href="#/components" image={<div style={{ background: "linear-gradient(135deg, #8ec5fc, #3eecac)" }} />}
    category="Website" title="Coffee shop" summary="Online menu and ordering." />;
}

// @demo CtaBanner | Tampilan|Display | Blok ajakan berlatar gelap.|Dark invitation block.
export function CtaBannerDemo() {
  return <CtaBanner title="Have a project?" description="Tell us about it."
    actions={<><Button variant="primary">Contact us</Button><Button>See work</Button></>} />;
}

// @demo ThemeToggle | Form|Forms | Ganti terang dan gelap: switch, tombol, atau tabs.|Switch light and dark: switch, button or tabs.
export function ThemeToggleDemo() {
  return (
    <>
      <div className="demo-row"><ThemeToggle variant="switch" label="Appearance" /><ThemeToggle variant="button" label="Appearance" /></div>
      <ThemeToggle label="Appearance" />
    </>
  );
}

// @demo ImagePositioner | Form|Forms | Geser dan zoom foto; hasilnya posisi yang bisa disimpan.|Drag and zoom a photo; the result is a position you can save.
export function ImagePositionerDemo() {
  const photo = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="700"><rect width="900" height="700" fill="#9ad7e6"/><circle cx="680" cy="170" r="90" fill="#ffcf8a"/><path d="M0 700 260 300 470 620 640 420 900 700z" fill="#8a6fd1"/></svg>')}`;
  const [position, setPosition] = useState({ x: 50, y: 50, zoom: 1.2 });
  return (
    <>
      <ImagePositioner src={photo} alt="Mountain" value={position} onChange={setPosition} />
      <div style={{ width: 96, height: 96, overflow: "hidden", borderRadius: 24 }}><img src={photo} alt="Result" style={positionStyle(position)} /></div>
    </>
  );
}

// @demo Pager | Navigasi|Navigation | Rentang data, baris per halaman, dan nomor halaman.|Range, rows per page and page numbers.
export function PagerDemo() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  return <Pager page={page} pageSize={pageSize} total={47} onPageChange={setPage} onPageSizeChange={setPageSize} />;
}

// @demo CopyButton | Tombol|Buttons | Salin nominal atau link.|Copy an amount or a link.
export function CopyButtonDemo() {
  return (
    <div className="demo-row">
      <CopyButton text="150000" label="Copy Rp150.000" />
      <CopyButton text="https://velune-ui.vercel.app" label="Copy link" variant="primary" />
      <CopyButton text="INV-0042" iconOnly />
    </div>
  );
}

// @demo DateTimePicker | Form|Forms | Tanggal dan jam dalam satu kolom; tidak bisa mundur.|Date and time in one field; no going back.
export function DateTimePickerDemo() {
  return <DateTimePicker label="Pickup" />;
}

// @demo NotificationBell | Feedback|Feedback | Lonceng dengan jumlah belum dibaca.|A bell with an unread count.
export function NotificationBellDemo() {
  const [items, setItems] = useState([
    { id: "1", title: "Payment received", description: "Rp150.000 from Nadia", time: "2 min", unread: true },
    { id: "2", title: "New order", description: "INV-0042", time: "1 h", unread: true },
    { id: "3", title: "Backup finished", time: "Yesterday" },
  ]);
  return (
    <div className="demo-row" style={{ justifyContent: "flex-end" }}>
      <NotificationBell items={items} onMarkAll={() => setItems(items.map((n) => ({ ...n, unread: false })))} />
    </div>
  );
}

// @demo AnnouncementBar | Feedback|Feedback | Pengumuman yang bisa ditutup.|An announcement you can close.
export function AnnouncementBarDemo() {
  const [round, setRound] = useState(0);
  return (
    <>
      <AnnouncementBar key={round} action={<TextLink href="#/changelog">See more</TextLink>}>Free delivery this week</AnnouncementBar>
      <AnnouncementBar key={`g${round}`} variant="glass" icon="info">Closed on Sunday</AnnouncementBar>
      <div className="demo-row"><Button size="sm" onClick={() => setRound(round + 1)}>Show again</Button></div>
    </>
  );
}

// @demo HeroBanner | Tampilan|Display | Banner yang bergeser otomatis dan bisa dijeda.|A banner that slides on its own and can be paused.
export function HeroBannerDemo() {
  return (
    <HeroBanner label="Promotions" interval={4000} slides={[
      { title: "New arrivals", text: "Fresh this week", action: <Button size="sm" variant="primary">Shop</Button> },
      { title: "Free delivery", text: "On orders above Rp200.000" },
      { title: "Member deals", text: "Every Friday" },
    ]} />
  );
}

// @demo LogoLoader | Feedback|Feedback | Logo sendiri sebagai loader.|Your own logo as a loader.
export function LogoLoaderDemo() {
  return (
    <div className="demo-row">
      <LogoLoader src="logo.svg" />
      <LogoLoader src="logo.svg" variant="ring" />
      <LogoLoader src="logo.svg" variant="bounce" />
    </div>
  );
}

// @demo MotionEnter | Motion|Motion | velune-motion: masuk, keluar, dan berurutan dengan pegas.|velune-motion: enter, exit and stagger with springs.
export function MotionEnterDemo() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <div className="demo-row"><Button size="sm" onClick={() => setOpen(!open)}>{open ? "Hide" : "Show"}</Button></div>
      <Presence>
        {open && (
          <motion.div key="box" exit={{ opacity: 0, scale: 0.9 }} style={{ display: "grid", gap: 10 }}>
            <Stagger each={0.08}>
              {["Order received", "Being packed", "On the way"].map((text) => (
                <motion.div key={text} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><Alert title={text} /></motion.div>
              ))}
            </Stagger>
          </motion.div>
        )}
      </Presence>
    </>
  );
}

// @demo MotionGesture | Motion|Motion | Hover, tekan, dan muncul saat terlihat.|Hover, press and appear when in view.
export function MotionGestureDemo() {
  return (
    <>
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}><Card>Appears when you scroll to it</Card></motion.div>
      <div className="demo-row">
        <motion.button type="button" className="vl-glass vl-button vl-primary vl-md" whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.92 }}>Press me</motion.button>
        <motion.button type="button" className="vl-glass vl-button vl-md" whileHover={{ rotate: -4, y: -4 }} transition={{ stiffness: 500, damping: 14 }}>Wiggle</motion.button>
      </div>
    </>
  );
}

// @demo MotionDrag | Motion|Motion | Geser dengan jari, mouse, atau tombol panah.|Drag by finger, mouse or arrow keys.
export function MotionDragDemo() {
  const area = useRef(null);
  return (
    <div ref={area} style={{ height: 160, padding: 12, borderRadius: 20, background: "rgb(128 128 128 / .14)" }}>
      <motion.div drag dragConstraints={area} aria-label="Draggable card" role="group" whileTap={{ scale: 1.08 }}
        style={{ display: "grid", placeItems: "center", width: 88, height: 88, borderRadius: 22, background: "var(--velune-accent)", color: "var(--velune-on-accent)", cursor: "grab" }}>
        Drag
      </motion.div>
    </div>
  );
}

// @demo MotionSwipe | Motion|Motion | Geser ke samping untuk menghapus.|Swipe sideways to remove.
export function MotionSwipeDemo() {
  const all = ["Invoice 0041", "Invoice 0042", "Invoice 0043"];
  const [items, setItems] = useState(all);
  const remove = (item) => setItems((list) => list.filter((x) => x !== item));
  return (
    <>
      <div style={{ display: "grid", gap: 10 }}>
        <Presence>
          {items.map((item) => (
            <motion.div key={item} layout exit={{ opacity: 0, x: -200 }}>
              <motion.div drag="x" dragSnapToOrigin dragMomentum={false} aria-label={item} role="group"
                onDragEnd={({ x }) => { if (x < -80) remove(item); }}>
                <Card size="sm"><div className="demo-row">{item}<Button size="sm" variant="ghost" onClick={() => remove(item)}>Delete</Button></div></Card>
              </motion.div>
            </motion.div>
          ))}
        </Presence>
      </div>
      <div className="demo-row"><Button size="sm" onClick={() => setItems(all)}>Restore</Button></div>
    </>
  );
}

// @demo MotionLayout | Motion|Motion | Posisi dan ukuran berubah dengan mulus.|Position and size change smoothly.
export function MotionLayoutDemo() {
  const [order, setOrder] = useState(["A", "B", "C", "D"]);
  const [big, setBig] = useState(false);
  return (
    <>
      <div className="demo-row">
        <Button size="sm" onClick={() => setOrder([...order.slice(1), order[0]])}>Shuffle</Button>
        <Button size="sm" onClick={() => setBig(!big)}>Resize</Button>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {order.map((id) => (
          <motion.div key={id} layout data-id={id}
            style={{ display: "grid", placeItems: "center", width: big && id === "A" ? 132 : 56, height: 56, borderRadius: 16, background: "rgb(128 128 128 / .18)", fontWeight: 700 }}>
            {id}
          </motion.div>
        ))}
      </div>
    </>
  );
}
