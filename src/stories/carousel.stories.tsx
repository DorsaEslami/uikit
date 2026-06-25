import type { Meta, StoryObj } from "@storybook/react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../components/carousel";

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "radio",
      options: ["horizontal", "vertical"],
    },
  },
} satisfies Meta<typeof Carousel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <div className="w-[500px] p-8">
      <Carousel {...args}>
        <CarouselContent
          className={
            args.orientation === "vertical" ? "h-[270px] -mt-1" : ""
          }
        >
          {Array.from({ length: 4 }).map((_, index) => (
            <CarouselItem key={index}>
              <div className="flex h-40 items-center justify-center rounded-xl bg-muted text-sm font-medium">
                Slide {index + 1}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
};