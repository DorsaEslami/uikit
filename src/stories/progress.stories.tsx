import type { Meta, StoryObj } from "@storybook/react"
import {
  Progress,
  ProgressTrack,
  ProgressIndicator,
} from "../components/progress"
import { Button } from "../components/button"
import * as React from "react"

const meta: Meta<typeof Progress> = {
  title: "Components/Progress",
  component: Progress,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <Progress value={0} />
      <Progress value={25} />
      <Progress value={50} />
      <Progress value={75} />
      <Progress value={100} />
    </div>
  ),
}

export const WithLabels: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span>دانلود فایل</span>
          <span>۰٪</span>
        </div>
        <Progress value={0} />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span>پردازش داده‌ها</span>
          <span>۴۵٪</span>
        </div>
        <Progress value={45} />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span>آپلود به سرور</span>
          <span>۷۸٪</span>
        </div>
        <Progress value={78} />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span>تکمیل شد</span>
          <span>۱۰۰٪</span>
        </div>
        <Progress value={100} />
      </div>
    </div>
  ),
}

export const WithIndicator: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Progress value={30}>
          <ProgressIndicator className="bg-blue-500" />
        </Progress>
      </div>

      <div className="space-y-2">
        <Progress value={60}>
          <ProgressIndicator className="bg-green-500" />
        </Progress>
      </div>

      <div className="space-y-2">
        <Progress value={90}>
          <ProgressIndicator className="bg-red-500" />
        </Progress>
      </div>
    </div>
  ),
}

export const WithTrack: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Progress value={40}>
          <ProgressTrack className="h-2" />
        </Progress>
      </div>

      <div className="space-y-2">
        <Progress value={60}>
          <ProgressTrack className="h-3" />
        </Progress>
      </div>

      <div className="space-y-2">
        <Progress value={80}>
          <ProgressTrack className="h-4" />
        </Progress>
      </div>
    </div>
  ),
}

function InteractiveExample() {
  const [progress, setProgress] = React.useState(13)

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span>پردازش در حال انجام</span>
          <span>{progress}%</span>
        </div>
        <Progress value={progress} />
      </div>
      <Button
        onClick={() => setProgress(Math.min(100, progress + 10))}
        className="w-full"
      >
        افزایش پیشرفت (+10%)
      </Button>
    </div>
  )
}

export const Interactive: Story = {
  render: () => <InteractiveExample />,
}

export const CustomStyling: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Progress value={75}>
          <ProgressTrack className="h-3 bg-gray-200">
            <ProgressIndicator className="bg-linear-to-r from-blue-500 to-purple-500 rounded-full" />
          </ProgressTrack>
        </Progress>
      </div>

      <div className="space-y-2">
        <Progress value={50}>
          <ProgressTrack className="h-4 bg-green-100">
            <ProgressIndicator className="bg-green-500 rounded-full" />
          </ProgressTrack>
        </Progress>
      </div>

      <div className="space-y-2">
        <Progress value={30}>
          <ProgressTrack className="h-2 bg-red-100">
            <ProgressIndicator className="bg-red-500 rounded-full" />
          </ProgressTrack>
        </Progress>
      </div>
    </div>
  ),
}
