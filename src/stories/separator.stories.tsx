import type { Meta, StoryObj } from "@storybook/react";
import { Separator } from "../components/separator";

const meta: Meta<typeof Separator> = {
  title: "Components/Separator",
  component: Separator,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "radio",
      options: ["horizontal", "vertical"],
      description: "جهت جداکننده",
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <div className="w-64 space-y-4">
      <p className="text-sm">بخش اول</p>
      <Separator {...args} />
      <p className="text-sm">بخش دوم</p>
    </div>
  ),
};

export const Vertical: Story = {
  args: {
    orientation: "vertical",
  },
  render: (args) => (
    <div className="flex h-12 items-center gap-4">
      <p className="text-sm">چپ</p>
      <Separator {...args} />
      <p className="text-sm">راست</p>
    </div>
  ),
};

export const InContent: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <div className="w-72 space-y-3">
      <div>
        <p className="text-sm font-medium">نام کاربر</p>
        <p className="text-xs text-muted-foreground">علی محمدی</p>
      </div>
      <Separator {...args} />
      <div>
        <p className="text-sm font-medium">ایمیل</p>
        <p className="text-xs text-muted-foreground">ali@example.com</p>
      </div>
      <Separator {...args} />
      <div>
        <p className="text-sm font-medium">شماره تلفن</p>
        <p className="text-xs text-muted-foreground">۰۹۱۲۳۴۵۶۷۸۹</p>
      </div>
    </div>
  ),
};
