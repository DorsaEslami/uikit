import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "../components/button";

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../components/popover";

const meta = {
  title: "Components/Popover",
  component: Popover,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Popover>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">
          Share
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-80">
        <PopoverHeader>
          <PopoverTitle>
            Share link
          </PopoverTitle>

          <PopoverDescription>
            Anyone with this link will be able to view this page.
          </PopoverDescription>
        </PopoverHeader>

        <div className="flex items-center gap-2">
          <div className="flex h-9 flex-1 items-center rounded-md border border-input bg-muted px-3 text-sm text-muted-foreground">
            https://example.com/share/abc123
          </div>

          <Button size="sm">
            Copy
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  ),
};