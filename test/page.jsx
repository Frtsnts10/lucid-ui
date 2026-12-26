"use client";
import { Card, ToastProvider } from "lucid-ui";
import * as demos from "./demos.jsx";

export default function Page() {
  return (
    <ToastProvider>
      {Object.entries(demos).map(([name, Demo]) => <Card key={name} id={name}><Demo /></Card>)}
    </ToastProvider>
  );
}
