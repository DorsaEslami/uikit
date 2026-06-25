import type { Meta, StoryObj } from "@storybook/react"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "../components/input-otp"
import { Button } from "../components/button"

const meta = {
  title: "Components/InputOTP",
  component: InputOTP,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="space-y-2">
      <div className="text-sm font-medium">کد تأیید را وارد کنید</div>
      <InputOTP maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <div className="text-xs text-muted-foreground">
        کد ۶ رقمی به شماره شما ارسال شد
      </div>
    </div>
  ),
}

export const WithGroups: Story = {
  render: () => (
    <div className="space-y-2">
      <div className="text-sm font-medium">کد تأیید ۴+۴ رقمی</div>
      <InputOTP maxLength={8}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
        <div className="text-2xl">-</div>
        <InputOTPGroup>
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
          <InputOTPSlot index={6} />
          <InputOTPSlot index={7} />
        </InputOTPGroup>
      </InputOTP>
      <div className="text-xs text-muted-foreground">
        کد تأیید به ایمیل شما ارسال شد
      </div>
    </div>
  ),
}

export const WithSeparator: Story = {
  render: () => (
    <div className="space-y-2">
      <div className="text-sm font-medium">کد بازیابی</div>
      <InputOTP maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <div className="text-2xl">:</div>
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <div className="text-xs text-muted-foreground">
        کد بازیابی حساب را وارد کنید
      </div>
    </div>
  ),
}

export const WithButton: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="text-sm font-medium">کد تأیید دو مرحله‌ای</div>
      <InputOTP maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <Button className="w-full">تأیید کد</Button>
      <div className="text-xs text-muted-foreground text-center">
        کد تأیید را در ۳۰ ثانیه وارد کنید
      </div>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="space-y-2">
      <div className="text-sm font-medium">کد تأیید غیرفعال</div>
      <InputOTP maxLength={6} disabled>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <div className="text-xs text-muted-foreground">
        در حال ارسال کد جدید...
      </div>
    </div>
  ),
}

export const WithPlaceholder: Story = {
  render: () => (
    <div className="space-y-2">
      <div className="text-sm font-medium">کد تأیید ۴ رقمی</div>
      <InputOTP maxLength={4}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <div className="text-xs text-muted-foreground">
        کد ۴ رقمی را با اعداد فارسی وارد کنید
      </div>
    </div>
  ),
}
