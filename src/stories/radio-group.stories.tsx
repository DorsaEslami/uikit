import type { Meta, StoryObj } from "@storybook/react"
import { RadioGroup, RadioGroupItem } from "../components/radio-group"
import { Label } from "../components/label"

const meta: Meta<typeof RadioGroup> = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="option-one">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-one" id="option-one" />
        <Label htmlFor="option-one">گزینه اول</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-two" id="option-two" />
        <Label htmlFor="option-two">گزینه دوم</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-three" id="option-three" />
        <Label htmlFor="option-three">گزینه سوم</Label>
      </div>
    </RadioGroup>
  ),
}

export const Vertical: Story = {
  render: () => (
    <RadioGroup defaultValue="option-one" className="grid gap-4">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-one" id="vertical-one" />
        <Label htmlFor="vertical-one">گزینه اول</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-two" id="vertical-two" />
        <Label htmlFor="vertical-two">گزینه دوم</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-three" id="vertical-three" />
        <Label htmlFor="vertical-three">گزینه سوم</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-four" id="vertical-four" />
        <Label htmlFor="vertical-four">گزینه چهارم</Label>
      </div>
    </RadioGroup>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <RadioGroup defaultValue="option-one" className="grid grid-cols-4 gap-4">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-one" id="horizontal-one" />
        <Label htmlFor="horizontal-one">گزینه اول</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-two" id="horizontal-two" />
        <Label htmlFor="horizontal-two">گزینه دوم</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-three" id="horizontal-three" />
        <Label htmlFor="horizontal-three">گزینه سوم</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-four" id="horizontal-four" />
        <Label htmlFor="horizontal-four">گزینه چهارم</Label>
      </div>
    </RadioGroup>
  ),
}

export const Disabled: Story = {
  render: () => (
    <RadioGroup defaultValue="option-one">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-one" id="disabled-one" />
        <Label htmlFor="disabled-one">گزینه فعال</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-two" id="disabled-two" disabled />
        <Label htmlFor="disabled-two" className="text-muted-foreground">گزینه غیرفعال</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-three" id="disabled-three" disabled />
        <Label htmlFor="disabled-three" className="text-muted-foreground">گزینه غیرفعال دیگر</Label>
      </div>
    </RadioGroup>
  ),
}

export const WithCards: Story = {
  render: () => (
    <RadioGroup defaultValue="card-one" className="grid gap-4">
      <div>
        <RadioGroupItem value="card-one" id="card-one" className="peer sr-only" />
        <Label
          htmlFor="card-one"
          className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary has-data-[state=checked]:border-primary"
        >
          <div className="mb-2 text-sm font-semibold">پلان پایه</div>
          <div className="text-xs text-muted-foreground">برای شروع کار</div>
          <div className="mt-2 text-lg font-bold">۵۰۰,۰۰۰ تومان</div>
        </Label>
      </div>
      <div>
        <RadioGroupItem value="card-two" id="card-two" className="peer sr-only" />
        <Label
          htmlFor="card-two"
          className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary has-data-[state=checked]:border-primary"
        >
          <div className="mb-2 text-sm font-semibold">پلان حرفه‌ای</div>
          <div className="text-xs text-muted-foreground">برای کسب‌وکارها</div>
          <div className="mt-2 text-lg font-bold">۱,۵۰۰,۰۰۰ تومان</div>
        </Label>
      </div>
      <div>
        <RadioGroupItem value="card-three" id="card-three" className="peer sr-only" />
        <Label
          htmlFor="card-three"
          className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary has-data-[state=checked]:border-primary"
        >
          <div className="mb-2 text-sm font-semibold">پلان سازمانی</div>
          <div className="text-xs text-muted-foreground">برای شرکت‌های بزرگ</div>
          <div className="mt-2 text-lg font-bold">۳,۰۰۰,۰۰۰ تومان</div>
        </Label>
      </div>
    </RadioGroup>
  ),
}

export const WithDescriptions: Story = {
  render: () => (
    <RadioGroup defaultValue="desc-one" className="grid gap-4">
      <div className="flex items-start space-x-3">
        <RadioGroupItem value="desc-one" id="desc-one" className="mt-1" />
        <div className="grid gap-1.5">
          <Label htmlFor="desc-one" className="font-medium">
            گزینه کامل
          </Label>
          <p className="text-sm text-muted-foreground">
            این گزینه شامل تمام ویژگی‌ها و قابلیت‌ها می‌باشد و برای کاربران حرفه‌ای مناسب است.
          </p>
        </div>
      </div>
      <div className="flex items-start space-x-3">
        <RadioGroupItem value="desc-two" id="desc-two" className="mt-1" />
        <div className="grid gap-1.5">
          <Label htmlFor="desc-two" className="font-medium">
            گزینه استاندارد
          </Label>
          <p className="text-sm text-muted-foreground">
            این گزینه شامل ویژگی‌های اصلی و ضروری می‌باشد و برای اکثر کاربران مناسب است.
          </p>
        </div>
      </div>
      <div className="flex items-start space-x-3">
        <RadioGroupItem value="desc-three" id="desc-three" className="mt-1" />
        <div className="grid gap-1.5">
          <Label htmlFor="desc-three" className="font-medium">
            گزینه ساده
          </Label>
          <p className="text-sm text-muted-foreground">
            این گزینه شامل ویژگی‌های پایه می‌باشد و برای کاربران مبتدی مناسب است.
          </p>
        </div>
      </div>
    </RadioGroup>
  ),
}

export const FormExample: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className="text-base font-semibold">روش پرداخت را انتخاب کنید</Label>
        <RadioGroup defaultValue="payment-one" className="grid gap-3">
          <div className="flex items-center space-x-3 rounded-lg border p-3 hover:bg-accent">
            <RadioGroupItem value="payment-one" id="payment-one" />
            <div className="flex-1">
              <Label htmlFor="payment-one" className="font-medium">
                کارت اعتباری
              </Label>
              <p className="text-sm text-muted-foreground">
                پرداخت با کارت‌های بانکی عضو شتاب
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3 rounded-lg border p-3 hover:bg-accent">
            <RadioGroupItem value="payment-two" id="payment-two" />
            <div className="flex-1">
              <Label htmlFor="payment-two" className="font-medium">
                حساب بانکی
              </Label>
              <p className="text-sm text-muted-foreground">
                انتقال مستقیم از حساب بانکی
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3 rounded-lg border p-3 hover:bg-accent">
            <RadioGroupItem value="payment-three" id="payment-three" />
            <div className="flex-1">
              <Label htmlFor="payment-three" className="font-medium">
                پرداخت در محل
              </Label>
              <p className="text-sm text-muted-foreground">
                پرداخت نقدی هنگام دریافت کالا
              </p>
            </div>
          </div>
        </RadioGroup>
      </div>
    </div>
  ),
}

export const CustomStyling: Story = {
  render: () => (
    <RadioGroup defaultValue="custom-one" className="grid gap-6">
      <div className="flex items-center space-x-3">
        <RadioGroupItem value="custom-one" id="custom-one" />
        <Label htmlFor="custom-one" className="text-lg font-semibold">
          گزینه ویژه
        </Label>
      </div>
      <div className="flex items-center space-x-3">
        <RadioGroupItem value="custom-two" id="custom-two" className="size-6" />
        <Label htmlFor="custom-two" className="text-lg">
          گزینه بزرگ
        </Label>
      </div>
      <div className="flex items-center space-x-3">
        <RadioGroupItem value="custom-three" id="custom-three" className="size-3" />
        <Label htmlFor="custom-three" className="text-sm">
          گزینه کوچک
        </Label>
      </div>
    </RadioGroup>
  ),
}
