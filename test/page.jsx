"use client";
import { useState } from "react";
import { Button, Card, Chip, Input, Menu, Modal, Progress, Tabs, Toggle } from "lucid-ui";

export default function Page() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState("");
  return (
    <Card>
      <Button variant="primary" onClick={() => setOpen(true)}>Publish</Button>
      <Button loading>Saving</Button>
      <Input label="Email" error="Wajib diisi" />
      <Toggle label="Remember me" />
      <Tabs label="View" items={[{ value: "list", label: "List" }, { value: "board", label: "Board" }]} onChange={setLog} />
      <Menu label="More" items={[{ label: "Rename", onSelect: () => setLog("renamed") }]} />
      <Chip onRemove={() => setLog("removed")}>Swift</Chip>
      <Progress label="Upload" value={140} />
      <output>{log}</output>
      <Modal open={open} onClose={() => setOpen(false)} title="Publish?"><Button onClick={() => setOpen(false)}>Close</Button></Modal>
    </Card>
  );
}
