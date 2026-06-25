import type { Meta, StoryObj } from "@storybook/react"
import * as React from "react"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "../components/context-menu"
import {
  FileTextIcon,
  FolderIcon,
  TrashIcon,
  CopyIcon,
  EditIcon,
  StarIcon,
  ArchiveIcon,
} from "lucide-react"

const meta: Meta<typeof ContextMenu> = {
  title: "Components/ContextMenu",
  component: ContextMenu,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="w-[300px] h-[200px] border-2 border-dashed border-muted-foreground/25 rounded-lg flex items-center justify-center">
      <ContextMenu>
        <ContextMenuTrigger className="flex h-[150px] w-[250px] cursor-pointer items-center justify-center rounded-lg border border-border bg-muted text-muted-foreground">
          راست‌کلیک کنید
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuGroup>
            <ContextMenuItem>
              <EditIcon className="me-2 size-4" />
              ویرایش
              <ContextMenuShortcut>⌘E</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              <CopyIcon className="me-2 size-4" />
              کپی
              <ContextMenuShortcut>⌘C</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem disabled>
              <ArchiveIcon className="me-2 size-4" />
              آرشیو
              <ContextMenuShortcut>⌘A</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuItem>
              <TrashIcon className="me-2 size-4" />
              حذف
              <ContextMenuShortcut>⌘D</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  ),
}

function CheckboxesExample() {
  const [showBookmarks, setShowBookmarks] = React.useState(true)
  const [showUrls, setShowUrls] = React.useState(false)
  const [showFiles, setShowFiles] = React.useState(true)

  return (
    <div className="w-[300px] h-[200px] border-2 border-dashed border-muted-foreground/25 rounded-lg flex items-center justify-center">
      <ContextMenu>
        <ContextMenuTrigger className="flex h-[150px] w-[250px] cursor-pointer items-center justify-center rounded-lg border border-border bg-muted text-muted-foreground">
          راست‌کلیک برای گزینه‌ها
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuGroup>
            <ContextMenuItem>
              <FileTextIcon className="me-2 size-4" />
              فایل جدید
              <ContextMenuShortcut>⌘N</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuCheckboxItem checked={showBookmarks} onCheckedChange={setShowBookmarks}>
              <StarIcon className="me-2 size-4" />
              نشانک‌ها
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem checked={showUrls} onCheckedChange={setShowUrls}>
              نمایش URLها
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem checked={showFiles} onCheckedChange={setShowFiles}>
              نمایش فایل‌ها
            </ContextMenuCheckboxItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuItem>
              <FolderIcon className="me-2 size-4" />
              باز کردن پوشه
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  )
}

export const WithCheckboxes: Story = {
  render: () => <CheckboxesExample />,
}

function RadioGroupExample() {
  const [view, setView] = React.useState("list")

  return (
    <div className="w-[300px] h-[200px] border-2 border-dashed border-muted-foreground/25 rounded-lg flex items-center justify-center">
      <ContextMenu>
        <ContextMenuTrigger className="flex h-[150px] w-[250px] cursor-pointer items-center justify-center rounded-lg border border-border bg-muted text-muted-foreground">
          راست‌کلیک برای تغییر نما
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuGroup>
            <ContextMenuLabel>نمایش</ContextMenuLabel>
            <ContextMenuRadioGroup value={view} onValueChange={setView}>
              <ContextMenuRadioItem value="list">
                <FileTextIcon className="me-2 size-4" />
                لیست
              </ContextMenuRadioItem>
              <ContextMenuRadioItem value="grid">
                نمایش شبکه‌ای
              </ContextMenuRadioItem>
              <ContextMenuRadioItem value="gallery">
                گالری
              </ContextMenuRadioItem>
            </ContextMenuRadioGroup>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuItem>
              <EditIcon className="me-2 size-4" />
              سفارشی‌سازی نما
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  )
}

export const WithRadioGroup: Story = {
  render: () => <RadioGroupExample />,
}

export const FileExplorer: Story = {
  render: () => (
    <div className="w-[400px] h-[300px] border-2 border-dashed border-muted-foreground/25 rounded-lg flex items-center justify-center">
      <ContextMenu>
        <ContextMenuTrigger className="flex h-[250px] w-[350px] cursor-pointer items-center justify-center rounded-lg border border-border bg-muted text-muted-foreground">
          <div className="text-center">
            <FolderIcon className="mx-auto size-8 mb-2" />
            <p>پوشه اسناد</p>
            <p className="text-xs text-muted-foreground">راست‌کلیک برای گزینه‌ها</p>
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuGroup>
            <ContextMenuItem>
              <FolderIcon className="me-2 size-4" />
              باز کردن
              <ContextMenuShortcut>Enter</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              <CopyIcon className="me-2 size-4" />
              کپی
              <ContextMenuShortcut>⌘C</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              <EditIcon className="me-2 size-4" />
              تغییر نام
              <ContextMenuShortcut>⌘R</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuCheckboxItem defaultChecked>
              <StarIcon className="me-2 size-4" />
              افزودن به نشانک‌ها
            </ContextMenuCheckboxItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuItem>
              <ArchiveIcon className="me-2 size-4" />
              فشرده‌سازی
            </ContextMenuItem>
            <ContextMenuItem>
              <TrashIcon className="me-2 size-4" />
              انتقال به سطل زباله
              <ContextMenuShortcut>Delete</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuLabel>خصوصیات</ContextMenuLabel>
            <ContextMenuItem disabled>
              اطلاعات فایل
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  ),
}
