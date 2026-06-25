import type { Meta, StoryObj } from "@storybook/react"
import * as React from "react"
import {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
} from "../components/command"
import { CalendarIcon, SmileIcon, RocketIcon, SearchIcon } from "lucide-react"

const meta: Meta<typeof Command> = {
  title: "Components/Command",
  component: Command,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="w-[400px]">
      <Command>
        <CommandInput placeholder="جستجو کنید..." />
        <CommandList>
          <CommandEmpty>نتیجه‌ای یافت نشد.</CommandEmpty>
          <CommandGroup heading="پیشنهادها">
            <CommandItem>
              <CalendarIcon className="me-2 size-4" />
              <span>تقویم</span>
            </CommandItem>
            <CommandItem>
              <SmileIcon className="me-2 size-4" />
              <span>اموجی</span>
              <CommandShortcut>⌘E</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <RocketIcon className="me-2 size-4" />
              <span>راه‌اندازی</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="تنظیمات">
            <CommandItem>
              <span>پروفایل</span>
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <span>حساب کاربری</span>
              <CommandShortcut>⌘A</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <span>تنظیمات</span>
              <CommandShortcut>⌘,</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  ),
}

function CommandDialogExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
      >
        فشردن ⌘K
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="یک دستور را جستجو کنید..." />
        <CommandList>
          <CommandEmpty>هیچ دستوری یافت نشد.</CommandEmpty>
          <CommandGroup heading="پیشنهادها">
            <CommandItem onSelect={() => setOpen(false)}>
              <CalendarIcon className="me-2 size-4" />
              <span>تقویم</span>
            </CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>
              <SearchIcon className="me-2 size-4" />
              <span>جستجو</span>
              <CommandShortcut>⌘K</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>
              <RocketIcon className="me-2 size-4" />
              <span>راه‌اندازی</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="پروژه‌ها">
            <CommandItem onSelect={() => setOpen(false)}>
              <span>پروژه الف</span>
              <CommandShortcut>⌘1</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>
              <span>پروژه ب</span>
              <CommandShortcut>⌘2</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>
              <span>پروژه ج</span>
              <CommandShortcut>⌘3</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  )
}

export const Dialog: Story = {
  render: () => <CommandDialogExample />,
}

export const WithGroups: Story = {
  render: () => (
    <div className="w-[450px]">
      <Command>
        <CommandInput placeholder="جستجوی دستورات..." />
        <CommandList>
          <CommandEmpty>دستوری یافت نشد.</CommandEmpty>

          <CommandGroup heading="پروفایل کاربری">
            <CommandItem>
              <span>مشاهده پروفایل</span>
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <span>ویرایش پروفایل</span>
              <CommandShortcut>⌘E</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <span>تنظیمات حریم خصوصی</span>
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="پروژه‌ها">
            <CommandItem>
              <span>ایجاد پروژه جدید</span>
              <CommandShortcut>⌘N</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <span>باز کردن پروژه</span>
              <CommandShortcut>⌘O</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <span>صادرات پروژه</span>
              <CommandShortcut>⌘⇧E</CommandShortcut>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="ابزارها">
            <CommandItem>
              <span>توسعه‌دهنده</span>
              <CommandShortcut>⌘D</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <span>کنسول</span>
              <CommandShortcut>⌘J</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <span>تنظیمات</span>
              <CommandShortcut>⌘,</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  ),
}

export const Minimal: Story = {
  render: () => (
    <div className="w-[350px]">
      <Command>
        <CommandInput placeholder="جستجوی سریع..." />
        <CommandList>
          <CommandEmpty>موردی یافت نشد.</CommandEmpty>
          <CommandGroup>
            <CommandItem>
              <span>صفحه اصلی</span>
            </CommandItem>
            <CommandItem>
              <span>داشبورد</span>
            </CommandItem>
            <CommandItem>
              <span>گزارش‌ها</span>
            </CommandItem>
            <CommandItem>
              <span>تنظیمات</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  ),
}
