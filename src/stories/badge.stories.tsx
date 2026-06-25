import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import { Badge } from '../components/badge'
import { Check, X, Edit } from 'lucide-react'

type BadgeProps = ComponentProps<typeof Badge>

const meta: Meta<BadgeProps> = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'radio',
      options: ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'],
      description: 'Visual style variant of the badge',
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl p-6">
        <Story />
      </div>
    ),
  ],
}

export default meta

type Story = StoryObj<BadgeProps>

export const Default: Story = {
  args: {
    variant: 'default',
  },
  render: (args) => (
    <div className="space-y-8">
      {/* Basic Examples */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">نمونه‌های پایه</h3>
        <div className="flex flex-wrap gap-2">
          <Badge variant={args.variant}>برچسب ساده</Badge>
          <Badge variant={args.variant}>با متن طولانی‌تر</Badge>
          <Badge variant={args.variant}>123</Badge>
        </div>
      </div>

      {/* With Icons */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">با آیکون</h3>
        <div className="flex flex-wrap gap-2">
          <Badge variant={args.variant}>
            <Check className="size-3" />
            تایید شده
          </Badge>
          <Badge variant={args.variant}>
            <X className="size-3" />
            خطا
          </Badge>
        </div>
      </div>

      {/* Status Examples */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">نمونه‌های وضعیت</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Badge variant={args.variant}>فعال</Badge>
            <span className="text-sm text-muted-foreground">کاربر در حال حاضر آنلاین است</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={args.variant}>در انتظار</Badge>
            <span className="text-sm text-muted-foreground">در حال بررسی درخواست شما</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={args.variant}>لغو شده</Badge>
            <span className="text-sm text-muted-foreground">این درخواست لغو شده است</span>
          </div>
        </div>
      </div>

      {/* Count Badges */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">برچسب‌های شمارنده</h3>
        <div className="flex flex-wrap gap-2">
          <Badge variant={args.variant}>5</Badge>
          <Badge variant={args.variant}>12</Badge>
          <Badge variant={args.variant}>99+</Badge>
        </div>
      </div>

      {/* Interactive Badges */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">برچسب‌های تعاملی</h3>
        <div className="flex flex-wrap gap-2">
          <Badge variant={args.variant} className="cursor-pointer">
            مشاهده جزئیات
          </Badge>
          <Badge variant={args.variant} className="cursor-pointer">
            <Edit className="size-3" />
            ویرایش
          </Badge>
          <Badge variant={args.variant} render={<a href="#">لینک</a>} />
        </div>
      </div>
    </div>
  ),
}
