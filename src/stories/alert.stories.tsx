import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import {
  Alert,
  AlertTitle,
  AlertDescription,
  AlertAction,
} from '../components/alert'
import { Info, XCircle } from 'lucide-react'

type AlertProps = ComponentProps<typeof Alert>

const meta: Meta<AlertProps> = {
  title: 'Components/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'radio',
      options: ['default', 'destructive'],
      description: 'Visual style variant of the alert',
    },

  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-md p-6">
        <Story />
      </div>
    ),
  ],
}

export default meta

type Story = StoryObj<AlertProps>

export const Default: Story = {
  args: {
    variant: 'default',
  },
  render: (args) => (
    <div className="space-y-4">
      {/* Default Alert with Title and Description */}
      <Alert variant={args.variant} className="w-full">
        <AlertTitle>اطلاعات</AlertTitle>
        <AlertDescription>
          این یک اطلاعیه پیش‌فرض است. برای ارائه اطلاعات مهم به کاربران بدون قطع کردن جریان کار آنها استفاده می‌شود.
        </AlertDescription>
        <AlertAction>
          <button className="text-sm underline hover:no-underline">رد کردن</button>
        </AlertAction>
      </Alert>

      {/* Destructive Alert */}
      <Alert variant="destructive" className="w-full">
        <AlertTitle>خطا</AlertTitle>
        <AlertDescription>
          این یک اطلاعیه خطا است. برای پیام‌های خطا، هشدارها یا اقداماتی که نیاز به توجه کاربر دارند استفاده می‌شود.
        </AlertDescription>
        <AlertAction>
          <button className="text-sm underline hover:no-underline">رفع مشکل</button>
        </AlertAction>
      </Alert>

      {/* Alert with Icon */}
      <Alert variant={args.variant} className="w-full">
        <Info className="size-4" />
        <AlertTitle>توجه</AlertTitle>
        <AlertDescription>
          این اطلاعیه شامل آیکون برای سلسله مراتب بصری بهتر و شناسایی سریع نوع اطلاعیه است.
        </AlertDescription>
      </Alert>

      {/* Simple Alert (Title Only) */}
      <Alert variant={args.variant} className="w-full">
        <AlertTitle>اطلاعیه ساده</AlertTitle>
      </Alert>

      {/* Simple Alert (Description Only) */}
      <Alert variant={args.variant} className="w-full">
        <AlertDescription>
          این یک اطلاعیه حداقلی با فقط توضیحات است. برای اعلان‌های ظریف که نیازی به عنوان ندارند استفاده می‌شود.
        </AlertDescription>
      </Alert>

      {/* Alert with Custom Content */}
      <Alert variant={args.variant} className="w-full">
        <AlertTitle>محتوای سفارشی</AlertTitle>
        <AlertDescription>
          این اطلاعیه محتوای سفارشی شامل:
        </AlertDescription>
        <div className="mt-2 space-y-1">
          <p className="text-sm">• موارد لیست سفارشی</p>
          <p className="text-sm">• انواع محتوای ترکیبی</p>
          <p className="text-sm">• گزینه‌های چیدمان انعطاف‌پذیر</p>
        </div>
        <AlertAction>
          <button className="rounded bg-primary px-3 py-1 text-xs text-primary-foreground hover:bg-primary/90">
            اقدام
          </button>
        </AlertAction>
      </Alert>

      {/* Destructive with Icon */}
      <Alert variant="destructive" className="w-full">
        <XCircle className="size-4" />
        <AlertTitle>هشدار</AlertTitle>
        <AlertDescription>
          این اطلاعیه مخرب شامل آیکون برای شناسایی بصری فوری اطلاعات حیاتی یا خطاها است.
        </AlertDescription>
        <AlertAction>
          <button className="text-sm underline hover:no-underline">تأیید</button>
        </AlertAction>
      </Alert>
    </div>
  ),
}
