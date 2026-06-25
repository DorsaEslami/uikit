import type { Meta, StoryObj } from "@storybook/react"
import { Item } from "../components/item"
import { Button } from "../components/button"
import { Checkbox } from "../components/checkbox"

const meta: Meta<typeof Item> = {
  title: "Components/Item",
  component: Item,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <Item>
        <div className="flex items-center space-x-3">
          <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-xs">۱</span>
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-medium">مورد اول</h4>
            <p className="text-xs text-muted-foreground">توضیحات کوتاه در مورد این مورد</p>
          </div>
        </div>
      </Item>
      <Item>
        <div className="flex items-center space-x-3">
          <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-xs">۲</span>
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-medium">مورد دوم</h4>
            <p className="text-xs text-muted-foreground">توضیحات کوتاه در مورد این مورد</p>
          </div>
        </div>
      </Item>
      <Item>
        <div className="flex items-center space-x-3">
          <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-xs">۳</span>
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-medium">مورد سوم</h4>
            <p className="text-xs text-muted-foreground">توضیحات کوتاه در مورد این مورد</p>
          </div>
        </div>
      </Item>
    </div>
  ),
}

export const WithCheckbox: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <Item>
        <div className="flex items-center space-x-3">
          <Checkbox />
          <div className="flex-1">
            <h4 className="text-sm font-medium">تکمیل پروفایل</h4>
            <p className="text-xs text-muted-foreground">اطلاعات پروفایل خود را تکمیل کنید</p>
          </div>
        </div>
      </Item>
      <Item>
        <div className="flex items-center space-x-3">
          <Checkbox defaultChecked />
          <div className="flex-1">
            <h4 className="text-sm font-medium">تأیید ایمیل</h4>
            <p className="text-xs text-muted-foreground">ایمیل خود را تأیید کرده‌اید</p>
          </div>
        </div>
      </Item>
      <Item>
        <div className="flex items-center space-x-3">
          <Checkbox />
          <div className="flex-1">
            <h4 className="text-sm font-medium">تنظیمات حریم خصوصی</h4>
            <p className="text-xs text-muted-foreground">تنظیمات حریم خصوصی را بررسی کنید</p>
          </div>
        </div>
      </Item>
    </div>
  ),
}

export const WithAvatar: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <Item>
        <div className="flex items-center space-x-3">
          <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-xs">ش</span>
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-medium">شادcn</h4>
            <p className="text-xs text-muted-foreground">شادcn/ui</p>
          </div>
        </div>
      </Item>
      <Item>
        <div className="flex items-center space-x-3">
          <div className="size-8 rounded-full bg-blue-100 flex items-center justify-center">
            <span className="text-blue-600 text-xs">ع‌ر</span>
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-medium">علی رضایی</h4>
            <p className="text-xs text-muted-foreground">توسعه‌دهنده وب</p>
          </div>
        </div>
      </Item>
      <Item>
        <div className="flex items-center space-x-3">
          <div className="size-8 rounded-full bg-pink-100 flex items-center justify-center">
            <span className="text-pink-600 text-xs">م‌ا</span>
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-medium">مریم احمدی</h4>
            <p className="text-xs text-muted-foreground">طراح UI/UX</p>
          </div>
        </div>
      </Item>
    </div>
  ),
}

export const WithActions: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <Item>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="size-8 rounded-full bg-green-100 flex items-center justify-center">
              <span className="text-green-600 text-xs">✓</span>
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium">وظیفه تکمیل شده</h4>
              <p className="text-xs text-muted-foreground">همه چیز آماده است</p>
            </div>
          </div>
          <Button variant="ghost" size="icon-sm">
            ×
          </Button>
        </div>
      </Item>
      <Item>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="size-8 rounded-full bg-yellow-100 flex items-center justify-center">
              <span className="text-yellow-600 text-xs">!</span>
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium">وظیفه در انتظار</h4>
              <p className="text-xs text-muted-foreground">منتظر تأیید مدیر</p>
            </div>
          </div>
          <Button variant="ghost" size="icon-sm">
            ×
          </Button>
        </div>
      </Item>
      <Item>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="size-8 rounded-full bg-red-100 flex items-center justify-center">
              <span className="text-red-600 text-xs">×</span>
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium">وظیفه لغو شده</h4>
              <p className="text-xs text-muted-foreground">این وظیفه لغو شده است</p>
            </div>
          </div>
          <Button variant="ghost" size="icon-sm">
            ×
          </Button>
        </div>
      </Item>
    </div>
  ),
}

export const CustomStyling: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <Item className="rounded-lg border-2 border-primary/20 bg-primary/5">
        <div className="flex items-center space-x-3">
          <div className="size-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-xs">★</span>
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-primary">مورد ویژه</h4>
            <p className="text-xs text-primary/70">این یک مورد ویژه است</p>
          </div>
        </div>
      </Item>
      <Item className="rounded-lg border-2 border-green-600/20 bg-green-50 dark:bg-green-950">
        <div className="flex items-center space-x-3">
          <div className="size-8 rounded-full bg-green-600 flex items-center justify-center">
            <span className="text-green-50 text-xs">✓</span>
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-green-700 dark:text-green-300">مورد موفق</h4>
            <p className="text-xs text-green-600 dark:text-green-400">عملیات با موفقیت انجام شد</p>
          </div>
        </div>
      </Item>
    </div>
  ),
}
