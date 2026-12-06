---
name: Precision Engineer Editorial
description: ระบบออกแบบใหม่สำหรับพอร์ตโฟลิโอและระบบ CMS ของ Siraphop Sangkrit (Software Developer)
colors:
  bg-canvas-dark: "oklch(14.8% 0.006 265)"
  bg-surface-dark: "oklch(18.4% 0.007 265)"
  bg-subtle-dark: "oklch(21.8% 0.008 265)"
  border-subtle-dark: "oklch(27.2% 0.009 265)"
  border-strong-dark: "oklch(36.5% 0.012 265)"
  fg-primary-dark: "oklch(96.2% 0.004 265)"
  fg-secondary-dark: "oklch(76.5% 0.009 265)"
  fg-muted-dark: "oklch(61.5% 0.010 265)"
  bg-canvas-light: "oklch(97.4% 0.003 95)"
  bg-surface-light: "oklch(100% 0 0)"
  bg-subtle-light: "oklch(94.6% 0.004 95)"
  border-subtle-light: "oklch(88.2% 0.005 95)"
  fg-primary-light: "oklch(17.5% 0.006 265)"
  fg-secondary-light: "oklch(39.5% 0.010 265)"
  accent-cobalt: "oklch(60.5% 0.210 262)"
  accent-cobalt-light: "oklch(52.5% 0.220 262)"
  status-emerald: "oklch(71.0% 0.165 162)"
  status-danger: "oklch(66.0% 0.195 25)"
typography:
  sans: '"Anuphan Variable", var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif'
  mono: 'var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace'
rounded:
  tag: "4px"
  control: "6px"
  panel: "8px"
  pill: "9999px"
---

# Design System: Precision Engineer Editorial

## Overview

ระบบภาพใหม่ที่ออกแบบแทนธีมเดิมทั้งหมด เพื่อสะท้อนบุคลิกของ **Software Developer** ที่ให้ความสำคัญกับความแม่นยำ โครงสร้างชัดเจน และความน่าเชื่อถือสำหรับทั้ง Recruiter/Hiring Manager และลูกค้าฟรีแลนซ์

- **Ground & Structure**: พื้นหลัง **Warm Obsidian** เป็นค่าเริ่มต้น พร้อมสลับเป็น **Warm Paper** (Light Mode) ได้ผ่านปุ่มบนแถบนำทาง วางกรอบเนื้อหากลางความกว้างสูงสุด `1160px` ขนาบด้วยเส้นโครงสร้าง `1px` แนวตั้งและแนวนอน (`--border-subtle`)
- **Color Discipline**: ใช้ชุด Neutral เป็นฐานทั้งหมด ตัดด้วยสีจุดเน้นเพียงสองบทบาทคือ **Crisp Cobalt Blue** สำหรับปุ่มหลัก/ลิงก์แอ็กชัน และ **Emerald** สำหรับจุดสถานะพร้อมรับงาน ปราศจากข้อความไล่สีรุ้งและพื้นหลังตกแต่งที่รบกวนสายตา
- **Typography**: Self-hosted 100% ด้วย `@fontsource-variable/anuphan` (ภาษาไทยเรขาคณิตคมชัด อ่านง่าย) ผสาน `Geist Sans` และ `Geist Mono` (ใช้สำหรับข้อมูลวันที่ `tabular-nums`, URL slug, แท็กเทคโนโลยี และข้อมูลสเปกเท่านั้น)
- **Browser Surfaces**: ปรับแต่ง `::selection`, `caret-color`, `:focus-visible`, `text-underline-offset` และ Custom Scrollbar ให้สอดคล้องกับระบบสีทั้ง Dark และ Light

## Surfaces & Modes

- **Public Portfolio (`/`, `/projects/[slug]`)**: โหมด Experience/Persuade — เน้นผลงานจริง, โครงสร้าง Case Study, ประวัติการทำงานแบบ Timeline, เมทริกซ์เทคโนโลยี 4 หมวด, และฟอร์มติดต่อที่แปลงความสนใจเป็นข้อความลง Inbox ได้ทันที
- **Owner Auth (`/login`)**: ฟอร์มล็อกอินแบบ Minimal Architectural Panel รองรับ **GitHub OAuth อย่างเดียว** (Owner allowlist ด้วย `ADMIN_EMAIL`) พร้อมสถานะการเชื่อมต่อ PostgreSQL และ GitHub OAuth
- **Admin CMS (`/admin/*`)**: โหมด Operate — Sidebar Workspace แยกหน้าชัดเจน (`Overview`, `Projects`, `Experience`, `Skills`, `Messages`, `Settings`) รองรับแท็บแก้ไข 2 ภาษา (`TH` / `EN`), Markdown Live Preview, Drag & Drop อัปโหลดขึ้น Cloudflare R2 และ Inline Confirmation (ไม่ใช้ `alert()` / `confirm()`)

## Do's and Don'ts

### Do:
- **Do** ใช้ตัวแปร CSS Semantic (`--bg-canvas`, `--bg-surface`, `--border-subtle`, `--fg-primary`, `--accent-cobalt`) จาก `src/app/globals.css` ทุกจุด
- **Do** ให้ภาษาไทยเป็นภาษาหลักและรองรับภาษาอังกฤษผ่านตัวช่วย `pickLocalized` พร้อม fallback อัตโนมัติ
- **Do** ใช้เส้นขอบ `1px` แทนการซ้อนการ์ดหลายชั้นหรือใส่เงาฟุ้งเกินจำเป็น

### Don't:
- **Don't** ใช้ข้อความไล่สี (gradient text), เส้นแสงตกแต่งพื้นหลัง, หรือแถบ kicker/eyebrow เหนือหัวข้อ
- **Don't** ใช้ `window.alert()` / `window.confirm()` ในหน้าหลังบ้าน
- **Don't** โหลดฟอนต์หรือไอคอนจาก CDN ภายนอกที่เสี่ยงต่อความเสถียรและ CSP
