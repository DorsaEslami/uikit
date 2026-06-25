import type { Meta, StoryObj } from "@storybook/react"
import { Label } from "../components/label"

const meta: Meta<typeof Label> = {
  title: "Components/Label",
  component: Label,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <Label htmlFor="email">ایمیل</Label>
      <input
        id="email"
        type="email"
        placeholder="example@email.com"
        className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm"
      />
    </div>
  ),
}

export const WithRequired: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <Label htmlFor="name">
        نام کامل <span className="text-destructive">*</span>
      </Label>
      <input
        id="name"
        placeholder="نام و نام خانوادگی"
        className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm"
      />
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <Label htmlFor="disabled" aria-disabled="true">
        فیلد غیرفعال
      </Label>
      <input
        id="disabled"
        placeholder="این فیلد غیرفعال است"
        className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm opacity-50"
        disabled
      />
    </div>
  ),
}

export const MultipleLabels: Story = {
  render: () => (
    <div className="w-[350px] space-y-6">
      <div className="space-y-2">
        <Label htmlFor="firstName">نام</Label>
        <input
          id="firstName"
          placeholder="نام خود را وارد کنید"
          className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="lastName" >
          نام خانوادگی
        </Label>
        <input
          id="lastName"
          placeholder="نام خانوادگی خود را وارد کنید"
          className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" >
          ایمیل
        </Label>
        <input
          id="email"
          type="email"
          placeholder="example@email.com"
          className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">
          شماره تلفن (اختیاری)
        </Label>
        <input
          id="phone"
          placeholder="۰۹۱۲۳۴۵۶۷۸۹"
          className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm"
        />
      </div>
    </div>
  ),
}

export const WithDescription: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label htmlFor="password">رمز عبور</Label>
        <input
          id="password"
          type="password"
          placeholder="رمز عبور خود را وارد کنید"
          className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm"
        />
        <p className="text-xs text-muted-foreground">
          رمز عبور باید حداقل ۸ کاراکتر و شامل حروف بزرگ، کوچک و اعداد باشد.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword" >
          تکرار رمز عبور
        </Label>
        <input
          id="confirmPassword"
          type="password"
          placeholder="رمز عبور را دوباره وارد کنید"
          className="h-8 w-full rounded-md border border-input bg-transparent px-3 text-sm"
        />
        <p className="text-xs text-muted-foreground">
          برای تأیید، رمز عبور را دوباره وارد کنید.
        </p>
      </div>
    </div>
  ),
}

export const CustomStyling: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label htmlFor="custom" className="text-lg font-semibold text-primary">
          برچسب سفارشی
        </Label>
        <input
          id="custom"
          placeholder="متن برچسب را وارد کنید"
          className="h-8 w-full rounded-md border-2 border-primary/20 bg-transparent px-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="secondary" className="text-sm text-muted-foreground">
          برچسب ثانویه
        </Label>
        <input
          id="secondary"
          placeholder="برچسب ثانویه"
          className="h-8 w-full rounded-md border border-input bg-muted/50 px-3 text-sm"
        />
      </div>
    </div>
  ),
}
