import type { Meta, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/accordion'

type AccordionProps = ComponentProps<typeof Accordion>

const meta: Meta<AccordionProps> = {
  title: 'Components/Accordion',
  component: Accordion,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'object',
      description: 'Controlled value of expanded item(s) - use for controlled accordion',
    },
    multiple: {
      control: 'boolean',
      description: 'Whether multiple items can be open at the same time',
    },
    defaultValue: {
      control: 'object',
      description: 'Default expanded item(s) - array of item values',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the entire accordion is disabled',
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full p-6">
        <Story />
      </div>
    ),
  ],
}

export default meta

type Story = StoryObj<AccordionProps>

export const Default: Story = {
  args: {
    multiple: true,
    defaultValue: ['item-1', 'item-3'],
  },
  render: (args) => (
    <Accordion {...args} className={'w-full h-[300px]'}>
      <AccordionItem value="item-1">
        <AccordionTrigger>حالت چندگانه</AccordionTrigger>
        <AccordionContent>
          این آکاردئون <strong>multiple=true</strong> دارد که به چندین آیتم اجازه می‌دهد به صورت همزمان باز شوند. سعی کنید چندین بخش را به صورت همزمان باز کنید! با تنظیم <strong>false</strong> فقط یک آیتم می‌تواند در هر زمان باز باشد.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-2">
        <AccordionTrigger>حالت غیرفعال</AccordionTrigger>
        <AccordionContent>
          کل آکاردئون می‌تواند با تنظیم <strong>disabled=true</strong> غیرفعال شود. وقتی غیرفعال است، همه آیتم‌ها غیرتعاملی شده و با شفافیت کمتر نمایش داده می‌شوند. سعی کنید کنترل غیرفعال را در بالا تغییر دهید!
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-3">
        <AccordionTrigger>آیتم‌های باز پیش‌فرض</AccordionTrigger>
        <AccordionContent>
          این آکاردئون <strong>defaultValue=['item-1', 'item-3']</strong> دارد، به این معنی که آیتم‌های ۱ و ۳ به صورت پیش‌فرض زمانی که کامپوننت بارگذاری می‌شود باز هستند. این برای برجسته کردن محتوای مهم در بارگذاری اولیه مفید است.
        </AccordionContent>
      </AccordionItem>


    </Accordion>
  ),
}
