import type { Meta, StoryObj } from "@storybook/react";
import { AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline, Copy, Scissors, ClipboardPaste } from "lucide-react";
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "../components/button-group";
import { Button } from "../components/button";

const meta: Meta<typeof ButtonGroup> = {
  title: "Components/ButtonGroup",
  component: ButtonGroup,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "radio",
      options: ["horizontal", "vertical"],
      description: "جهت گروه دکمه‌ها",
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
    <ButtonGroup {...args}>
      <Button variant="outline">برش</Button>
      <Button variant="outline">کپی</Button>
      <Button variant="outline">چسباندن</Button>
    </ButtonGroup>
  ),
};

export const Vertical: Story = {
  args: {
    orientation: "vertical",
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">بالا</Button>
      <Button variant="outline">وسط</Button>
      <Button variant="outline">پایین</Button>
    </ButtonGroup>
  ),
};

export const WithIcons: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline" size="icon">
        <Bold className="size-4" />
      </Button>
      <Button variant="outline" size="icon">
        <Italic className="size-4" />
      </Button>
      <Button variant="outline" size="icon">
        <Underline className="size-4" />
      </Button>
    </ButtonGroup>
  ),
};

export const WithText: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <ButtonGroupText>https://</ButtonGroupText>
      <Button variant="outline">ورود به سایت</Button>
    </ButtonGroup>
  ),
};

export const WithSeparator: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline" size="icon">
        <Copy className="size-4" />
      </Button>
      <Button variant="outline" size="icon">
        <Scissors className="size-4" />
      </Button>
      <ButtonGroupSeparator />
      <Button variant="outline" size="icon">
        <ClipboardPaste className="size-4" />
      </Button>
    </ButtonGroup>
  ),
};

export const AlignmentGroup: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline" size="icon">
        <AlignRight className="size-4" />
      </Button>
      <Button variant="outline" size="icon">
        <AlignCenter className="size-4" />
      </Button>
      <Button variant="outline" size="icon">
        <AlignLeft className="size-4" />
      </Button>
    </ButtonGroup>
  ),
};
