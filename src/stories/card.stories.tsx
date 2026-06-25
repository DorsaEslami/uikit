import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../components/card'

type CardProps = ComponentProps<typeof Card>

const meta: Meta<CardProps> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'radio',
      options: ['default', 'sm'],
      description: 'Card size variant',
    },
    className: {
      control: false,
    },
  },
}

export default meta

type Story = StoryObj<CardProps>

export const Default: Story = {
  args: {
    size: 'default',
  },
  render: (args: CardProps) => (
    <div className="w-full p-8">
      <Card {...args}>
        <CardHeader>
          <CardTitle>عنوان کارت</CardTitle>

          <CardDescription>این یک توضیح کوتاه برای کامپوننت کارت است.</CardDescription>

          <CardAction>
            <button className="rounded-md border px-3 py-1 text-xs">عملیات</button>
          </CardAction>
        </CardHeader>

        <CardContent>
          <p>
            این ناحیه اصلی محتوای کارت است. شما می‌توانید هر محتوای سفارشی را در اینجا قرار دهید شامل
            متن، فرم‌ها، نمودارها، یا رسانه.
          </p>
        </CardContent>

        <CardFooter>
          <p className="text-sm text-muted-foreground">محتوای فوتر در اینجا قرار می‌گیرد</p>
        </CardFooter>
      </Card>
    </div>
  ),
}
