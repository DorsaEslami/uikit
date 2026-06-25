import type { Meta, StoryObj } from "@storybook/react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../components/tooltip"
import { Button } from "../components/button"
import {
  PlusIcon,
  InfoIcon,
  SettingsIcon,
  HelpCircleIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "lucide-react"

const meta: Meta<typeof Tooltip> = {
  title: "Components/Tooltip",
  component: Tooltip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline">
          <PlusIcon className="mr-2 size-4" />
          افزودن
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>افزودن مورد جدید</p>
      </TooltipContent>
    </Tooltip>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="ghost" size="icon">
          <InfoIcon className="size-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>اطلاعات بیشتر</p>
      </TooltipContent>
    </Tooltip>
  ),
}

export const Top: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline">
          <SettingsIcon className="mr-2 size-4" />
          تنظیمات
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top">
        <p>تنظیمات برنامه</p>
      </TooltipContent>
    </Tooltip>
  ),
}

export const Bottom: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline">
          <HelpCircleIcon className="mr-2 size-4" />
          راهنما
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        <p>راهنمای استفاده</p>
      </TooltipContent>
    </Tooltip>
  ),
}

export const Left: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline">
          <AlertTriangleIcon className="mr-2 size-4" />
          هشدار
        </Button>
      </TooltipTrigger>
      <TooltipContent side="left">
        <p>هشدار مهم</p>
      </TooltipContent>
    </Tooltip>
  ),
}

export const Right: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline">
          <CheckCircleIcon className="mr-2 size-4" />
          تأیید
        </Button>
      </TooltipTrigger>
      <TooltipContent side="right">
        <p>تأیید عملیات</p>
      </TooltipContent>
    </Tooltip>
  ),
}

export const WithDelay: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline">
          <XCircleIcon className="mr-2 size-4" />
          لغو
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>لغو عملیات (با تأخیر ۱ ثانیه)</p>
      </TooltipContent>
    </Tooltip>
  ),
}

export const LongContent: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline">
          متن طولانی
        </Button>
      </TooltipTrigger>
      <TooltipContent className="max-w-xs">
        <p>
          این یک توالت‌پ با محتوای طولانی است که برای نمایش قابلیت‌های پیچیده‌تر توالت‌پ استفاده می‌شود.
          می‌توانید در اینجا متن‌های طولانی قرار دهید.
        </p>
      </TooltipContent>
    </Tooltip>
  ),
}

export const WithoutArrow: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline">
          بدون فلش
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>تولت‌پ بدون فلش</p>
      </TooltipContent>
    </Tooltip>
  ),
}

export const CustomStyling: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline">
          استایل سفارشی
        </Button>
      </TooltipTrigger>
      <TooltipContent className="bg-primary text-primary-foreground border-primary">
        <p>تولت‌پ با استایل سفارشی</p>
      </TooltipContent>
    </Tooltip>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline" disabled>
          دکمه غیرفعال
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>این دکمه غیرفعال است</p>
      </TooltipContent>
    </Tooltip>
  ),
}
