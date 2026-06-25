import type { Meta, StoryObj } from "@storybook/react"
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "../components/hover-card"
import { Button } from "../components/button"
import { CalendarIcon, MapPinIcon, UsersIcon } from "lucide-react"

const meta: Meta<typeof HoverCard> = {
  title: "Components/HoverCard",
  component: HoverCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger>
        <Button variant="outline">@username</Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="flex flex-col space-y-2">
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">@username</h4>
            <p className="text-xs text-muted-foreground">
              کاربرند توییتر
            </p>
          </div>
          <div className="flex items-center pt-2">
            <CalendarIcon className="size-4 text-muted-foreground" />
            <span className="text-xs text-mutedforeground ms-2">
              عضو از سال ۱۴۰۱
            </span>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
}

export const WithActions: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger>
        <Button variant="outline">مشاهده پروفایل</Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold">علی رضایی</h4>
            <Button variant="ghost" size="icon-sm">
              <span className="sr-only">بستن</span>
              ×
            </Button>
          </div>
          <div className="flex flex-col space-y-2">
            <div className="flex items-center space-x-2 text-sm">
              <MapPinIcon className="size-4 text-muted-foreground" />
              <span>تهران، ایران</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <UsersIcon className="size-4 text-muted-foreground" />
              <span>توسعه‌دهنده وب</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <CalendarIcon className="size-4 text-muted-foreground" />
              <span>عضو از ۳ سال پیش</span>
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm">
              ارسال پیام
            </Button>
            <Button size="sm">
              مشاهده پروفایل
            </Button>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
}

export const SideVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <HoverCard>
        <HoverCardTrigger>
          <Button variant="outline">بالا</Button>
        </HoverCardTrigger>
        <HoverCardContent side="top">
          <div className="flex flex-col space-y-2">
            <h4 className="text-sm font-semibold">اطلاعات بالایی</h4>
            <p className="text-xs text-muted-foreground">
              این محتوا در بالای کارت نمایش داده می‌شود.
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>

      <HoverCard>
        <HoverCardTrigger>
          <Button variant="outline">پایین</Button>
        </HoverCardTrigger>
        <HoverCardContent side="right" align="start">
          <div className="flex flex-col space-y-2">
            <h4 className="text-sm font-semibold">اطلاعات پایینی</h4>
            <p className="text-xs text-muted-foreground">
              این محتوا در پایین کارت نمایش داده می‌شود.
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>

      <HoverCard>
        <HoverCardTrigger>
          <Button variant="outline">چپ</Button>
        </HoverCardTrigger>
        <HoverCardContent side="left" align="end">
          <div className="flex flex-col space-y-2">
            <h4 className="text-sm font-semibold">اطلاعات چپ</h4>
            <p className="text-xs text-muted-foreground">
              این محتوا در چپ کارت نمایش داده می‌شود.
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  ),
}

export const RichContent: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger>
        <Button variant="outline" className="size-10 rounded-full">
          CN
        </Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="flex flex-col space-y-4">
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">شادcn</h4>
            <p className="text-xs text-muted-foreground">
              مجموعه کامپوننت‌های مدرن و قابل استفاده برای ساخت رابط کاربری مدرن با ری‌اکت و تیلویند.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 text-xs">
            <div className="flex flex-col items-center space-y-1">
              <div className="bg-primary/10 rounded p-2 text-center">
                <span className="text-primary">۲۰+</span>
              </div>
              <span className="text-muted-foreground">کامپوننت</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <div className="bg-green-600/10 rounded p-2 text-center">
                <span className="text-green-600">۱۰۰+</span>
              </div>
              <span className="text-muted-foreground">مثال</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <div className="bg-purple-600/10 rounded p-2 text-center">
                <span className="text-purple-600">۵۰+</span>
              </div>
              <span className="text-muted-foreground">موضوع</span>
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm">
              دنبال کردن
            </Button>
            <Button size="sm">
              مشاهده پروفایل
            </Button>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
}

export const CustomStyling: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <HoverCard>
        <HoverCardTrigger>
          <Button variant="outline" className="bg-linear-to-r from-purple-500 to-pink-500 text-white border-0">
            دکمه‌ی رنگی
          </Button>
        </HoverCardTrigger>
        <HoverCardContent className="bg-linear-to-br from-purple-600 to-pink-600 text-white border-0">
          <div className="flex flex-col space-y-2">
            <h4 className="text-sm font-semibold text-white">دکمه‌ی رنگی</h4>
            <p className="text-xs text-white/80">
              این کارت از گرادینت رنگی استفاده می‌کند.
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>

      <HoverCard>
        <HoverCardTrigger>
          <Button variant="outline" className="rounded-full px-6">
            دکمه گرد
          </Button>
        </HoverCardTrigger>
        <HoverCardContent className="rounded-2xl">
          <div className="flex flex-col space-y-2">
            <h4 className="text-sm font-semibold">دکمه گرد</h4>
            <p className="text-xs text-muted-foreground">
              این کارت با گوشه‌های گرد نمایش داده می‌شود.
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  ),
}
