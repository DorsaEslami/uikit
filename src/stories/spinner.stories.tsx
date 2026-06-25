import type { Meta, StoryObj } from "@storybook/react"
import { Spinner } from "../components/spinner"
import { Button } from "../components/button"
import { Card } from "../components/card"

const meta: Meta<typeof Spinner> = {
  title: "Components/Spinner",
  component: Spinner,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <Spinner />,
}

export const DifferentSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner className="size-4" />
      <Spinner className="size-6" />
      <Spinner className="size-8" />
      <Spinner className="size-12" />
      <Spinner className="size-16" />
    </div>
  ),
}

export const WithText: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Spinner />
      <span className="text-sm">در حال بارگذاری...</span>
    </div>
  ),
}

export const InButton: Story = {
  render: () => (
    <div className="flex gap-4">
      <Button disabled>
        <Spinner className="mr-2" />
        در حال پردازش
      </Button>
      <Button variant="outline" disabled>
        <Spinner className="mr-2" />
        لطفا صبر کنید
      </Button>
      <Button variant="ghost" disabled>
        <Spinner className="mr-2" />
        بارگذاری
      </Button>
    </div>
  ),
}

export const Centered: Story = {
  render: () => (
    <Card className="w-[300px] h-[200px] flex items-center justify-center">
      <div className="flex flex-col items-center gap-2">
        <Spinner className="size-8" />
        <span className="text-sm text-muted-foreground">در حال بارگذاری اطلاعات...</span>
      </div>
    </Card>
  ),
}

export const WithColors: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner className="text-blue-500" />
      <Spinner className="text-green-500" />
      <Spinner className="text-yellow-500" />
      <Spinner className="text-red-500" />
      <Spinner className="text-purple-500" />
    </div>
  ),
}

export const LoadingStates: Story = {
  render: () => (
    <div className="space-y-4 w-[350px]">
      <Card className="p-4">
        <div className="flex items-center gap-2">
          <Spinner className="size-4" />
          <span className="text-sm">اتصال به سرور...</span>
        </div>
      </Card>
      
      <Card className="p-4">
        <div className="flex items-center gap-2">
          <Spinner className="size-4" />
          <span className="text-sm">دانلود فایل (۴۵%)...</span>
        </div>
      </Card>
      
      <Card className="p-4">
        <div className="flex items-center gap-2">
          <Spinner className="size-4" />
          <span className="text-sm">پردازش داده‌ها...</span>
        </div>
      </Card>
      
      <Card className="p-4">
        <div className="flex items-center gap-2">
          <Spinner className="size-4" />
          <span className="text-sm">ذخیره تغییرات...</span>
        </div>
      </Card>
    </div>
  ),
}

export const FullPage: Story = {
  render: () => (
    <Card className="w-[400px] h-[300px] flex flex-col items-center justify-center">
      <Spinner className="size-12 mb-4" />
      <h3 className="text-lg font-semibold mb-2">در حال بارگذاری</h3>
      <p className="text-sm text-muted-foreground text-center max-w-[250px]">
        لطفا صبر کنید تا اطلاعات شما بارگذاری شود. این عملیات ممکن است چند ثانیه طول بکشد.
      </p>
    </Card>
  ),
}

export const InTable: Story = {
  render: () => (
    <Card className="w-[400px] p-4">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-right p-2">نام</th>
            <th className="text-right p-2">وضعیت</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="p-2">علی رضایی</td>
            <td className="p-2">
              <div className="flex items-center gap-2">
                <Spinner className="size-4" />
                <span className="text-sm">در حال پردازش</span>
              </div>
            </td>
          </tr>
          <tr className="border-b">
            <td className="p-2">مریم احمدی</td>
            <td className="p-2">
              <div className="flex items-center gap-2">
                <Spinner className="size-4" />
                <span className="text-sm">در حال بررسی</span>
              </div>
            </td>
          </tr>
          <tr>
            <td className="p-2">رضا محمدی</td>
            <td className="p-2">
              <div className="flex items-center gap-2">
                <Spinner className="size-4" />
                <span className="text-sm">در حال ارسال</span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </Card>
  ),
}

export const CustomSpeed: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <div className="flex flex-col items-center gap-2">
        <Spinner className="size-6" />
        <span className="text-xs">سرعت عادی</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner className="size-6" style={{ animationDuration: '1s' }} />
        <span className="text-xs">سریع</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner className="size-6" style={{ animationDuration: '2s' }} />
        <span className="text-xs">آهسته</span>
      </div>
    </div>
  ),
}
