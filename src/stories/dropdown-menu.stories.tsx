import type { Meta, StoryObj } from "@storybook/react"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "../components/dropdown-menu"
import {
  FileTextIcon,
  FolderIcon,
  TrashIcon,
  CopyIcon,
  EditIcon,
  StarIcon,
  ArchiveIcon,
  MoreHorizontalIcon,
} from "lucide-react"
import { Button } from "../components/button"

const meta: Meta<typeof DropdownMenu> = {
  title: "Components/DropdownMenu",
  component: DropdownMenu,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="outline">
          <MoreHorizontalIcon className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <EditIcon className="me-2 size-4" />
          ویرایش
          <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CopyIcon className="me-2 size-4" />
          کپی
          <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <ArchiveIcon className="me-2 size-4" />
          آرشیو
          <DropdownMenuShortcut>⌘A</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <TrashIcon className="me-2 size-4" />
          حذف
          <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

export const WithCheckboxes: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="outline">گزینه‌ها</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <FileTextIcon className="me-2 size-4" />
          فایل جدید
          <DropdownMenuShortcut>⌘N</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem defaultChecked>
          <StarIcon className="me-2 size-4" />
          نشانک‌ها
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>
          نمایش URLها
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem defaultChecked>
          نمایش فایل‌ها
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <FolderIcon className="me-2 size-4" />
          باز کردن پوشه
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

export const WithRadioGroup: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="outline">نمایش</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>نمایش</DropdownMenuLabel>
        <DropdownMenuRadioGroup defaultValue="list">
          <DropdownMenuRadioItem value="list">
            <FileTextIcon className="me-2 size-4" />
            لیست
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="grid">
            نمایش شبکه‌ای
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="gallery">
            گالری
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <EditIcon className="me-2 size-4" />
          سفارشی‌سازی نما
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

export const FileExplorer: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="ghost" size="icon">
            <MoreHorizontalIcon className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <FolderIcon className="me-2 size-4" />
              باز کردن
              <DropdownMenuShortcut>Enter</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CopyIcon className="me-2 size-4" />
              کپی
              <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <EditIcon className="me-2 size-4" />
              تغییر نام
              <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuCheckboxItem defaultChecked>
              <StarIcon className="me-2 size-4" />
              افزودن به نشانک‌ها
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <ArchiveIcon className="me-2 size-4" />
              فشرده‌سازی
            </DropdownMenuItem>
            <DropdownMenuItem>
              <TrashIcon className="me-2 size-4" />
              انتقال به سطل زباله
              <DropdownMenuShortcut>Delete</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>خصوصیات</DropdownMenuLabel>
            <DropdownMenuItem disabled>
              اطلاعات فایل
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="text-center">
        <FolderIcon className="mx-auto size-8 mb-2" />
        <p>پوشه اسناد</p>
        <p className="text-xs text-muted-foreground">کلیک برای گزینه‌ها</p>
      </div>
    </div>
  ),
}
