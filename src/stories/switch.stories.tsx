import type { Meta, StoryObj } from "@storybook/react"
import { Switch } from "../components/switch"
import { Label } from "../components/label"
import { Card } from "../components/card"
import { MoonIcon, SunIcon, BellIcon, MailIcon, WifiIcon } from "lucide-react"

const meta: Meta<typeof Switch> = {
  title: "Components/Switch",
  component: Switch,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" />
      <Label htmlFor="airplane-mode">حالت هواپیما</Label>
    </div>
  ),
}

export const Checked: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Switch id="notifications" defaultChecked />
      <Label htmlFor="notifications">اعلان‌ها</Label>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Switch id="disabled-checked" disabled defaultChecked />
        <Label htmlFor="disabled-checked" className="text-muted-foreground">
          غیرفعال (روشن)
        </Label>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="disabled-unchecked" disabled />
        <Label htmlFor="disabled-unchecked" className="text-muted-foreground">
          غیرفعال (خاموش)
        </Label>
      </div>
    </div>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Switch id="dark-mode" />
        <Label htmlFor="dark-mode" className="flex items-center space-x-2">
          <MoonIcon className="size-4" />
          <span>حالت تاریک</span>
        </Label>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="light-mode" defaultChecked />
        <Label htmlFor="light-mode" className="flex items-center space-x-2">
          <SunIcon className="size-4" />
          <span>حالت روشن</span>
        </Label>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="wifi" defaultChecked />
        <Label htmlFor="wifi" className="flex items-center space-x-2">
          <WifiIcon className="size-4" />
          <span>Wi-Fi</span>
        </Label>
      </div>
    </div>
  ),
}

export const FormExample: Story = {
  render: () => (
    <Card className="w-[350px] p-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">تنظیمات اعلان‌ها</h3>
          <p className="text-sm text-muted-foreground">
            انتخاب کنید کدام اعلان‌ها را دریافت کنید
          </p>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="email-notifications" className="flex items-center space-x-2">
              <MailIcon className="size-4" />
              <span>ایمیل</span>
            </Label>
            <Switch id="email-notifications" defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <Label htmlFor="push-notifications" className="flex items-center space-x-2">
              <BellIcon className="size-4" />
              <span>پوش نوتیفیکیشن</span>
            </Label>
            <Switch id="push-notifications" />
          </div>
          
          <div className="flex items-center justify-between">
            <Label htmlFor="sms-notifications">پیامک</Label>
            <Switch id="sms-notifications" />
          </div>
        </div>
        
        <div className="pt-4 border-t">
          <div className="flex items-center justify-between">
            <Label htmlFor="all-notifications">تمام اعلان‌ها</Label>
            <Switch id="all-notifications" />
          </div>
        </div>
      </div>
    </Card>
  ),
}

export const MultipleSwitches: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Switch id="option1" />
        <Label htmlFor="option1">گزینه اول</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="option2" defaultChecked />
        <Label htmlFor="option2">گزینه دوم</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="option3" />
        <Label htmlFor="option3">گزینه سوم</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="option4" defaultChecked />
        <Label htmlFor="option4">گزینه چهارم</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="option5" />
        <Label htmlFor="option5">گزینه پنجم</Label>
      </div>
    </div>
  ),
}

export const VerticalLayout: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <h4 className="font-medium">تنظیمات حریم خصوصی</h4>
        <div className="flex items-center space-x-2">
          <Switch id="profile-public" />
          <Label htmlFor="profile-public">نمایش پروفایل عمومی</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Switch id="show-email" defaultChecked />
          <Label htmlFor="show-email">نمایش ایمیل</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Switch id="show-phone" />
          <Label htmlFor="show-phone">نمایش شماره تلفن</Label>
        </div>
      </div>
      
      <div className="space-y-2">
        <h4 className="font-medium">تنظیمات امنیتی</h4>
        <div className="flex items-center space-x-2">
          <Switch id="two-factor" defaultChecked />
          <Label htmlFor="two-factor">احراز هویت دو مرحله‌ای</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Switch id="login-alerts" />
          <Label htmlFor="login-alerts">هشدارهای ورود</Label>
        </div>
      </div>
    </div>
  ),
}

export const CustomStyling: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Switch id="custom1" className="data-[state=checked]:bg-green-500" />
        <Label htmlFor="custom1">سبز هنگام انتخاب</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="custom2" className="data-[state=checked]:bg-red-500" />
        <Label htmlFor="custom2">قرمز هنگام انتخاب</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="custom3" className="size-6" />
        <Label htmlFor="custom3">اندازه بزرگ</Label>
      </div>
    </div>
  ),
}
