import type { Meta, StoryObj } from "@storybook/react"
import { Skeleton } from "../components/skeleton"

const meta: Meta<typeof Skeleton> = {
  title: "Components/Skeleton",
  component: Skeleton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  ),
}

export const Card: Story = {
  render: () => (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-[125px] w-[250px] rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  ),
}

export const Avatar: Story = {
  render: () => (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  ),
}

export const Text: Story = {
  render: () => (
    <div className="space-y-2">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-[90%]" />
      <Skeleton className="h-4 w-[80%]" />
      <Skeleton className="h-4 w-[70%]" />
    </div>
  ),
}

export const Button: Story = {
  render: () => (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-10 w-[100px] rounded-md" />
      <Skeleton className="h-10 w-[100px] rounded-md" />
      <Skeleton className="h-10 w-[100px] rounded-md" />
    </div>
  ),
}

export const Input: Story = {
  render: () => (
    <div className="space-y-2">
      <Skeleton className="h-10 w-[300px]" />
      <Skeleton className="h-10 w-[300px]" />
      <Skeleton className="h-10 w-[300px]" />
    </div>
  ),
}

export const Table: Story = {
  render: () => (
    <div className="space-y-3">
      <div className="flex space-x-4">
        <Skeleton className="h-8 w-[100px]" />
        <Skeleton className="h-8 w-[150px]" />
        <Skeleton className="h-8 w-[120px]" />
        <Skeleton className="h-8 w-[80px]" />
      </div>
      <div className="flex space-x-4">
        <Skeleton className="h-8 w-[100px]" />
        <Skeleton className="h-8 w-[150px]" />
        <Skeleton className="h-8 w-[120px]" />
        <Skeleton className="h-8 w-[80px]" />
      </div>
      <div className="flex space-x-4">
        <Skeleton className="h-8 w-[100px]" />
        <Skeleton className="h-8 w-[150px]" />
        <Skeleton className="h-8 w-[120px]" />
        <Skeleton className="h-8 w-[80px]" />
      </div>
    </div>
  ),
}

export const List: Story = {
  render: () => (
    <div className="space-y-3">
      <div className="flex items-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <Skeleton className="h-4 w-[250px]" />
      </div>
      <div className="flex items-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
      <div className="flex items-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <Skeleton className="h-4 w-[280px]" />
      </div>
    </div>
  ),
}

export const Chart: Story = {
  render: () => (
    <div className="flex items-end space-x-2 h-[200px]">
      <Skeleton className="h-4/5 w-8 rounded-t" />
      <Skeleton className="h-3/5 w-8 rounded-t" />
      <Skeleton className="h-full w-8 rounded-t" />
      <Skeleton className="h-2/5 w-8 rounded-t" />
      <Skeleton className="h-3/4 w-8 rounded-t" />
      <Skeleton className="h-1/2 w-8 rounded-t" />
      <Skeleton className="h-4/5 w-8 rounded-t" />
    </div>
  ),
}

export const Form: Story = {
  render: () => (
    <div className="space-y-4 w-[350px]">
      <div className="space-y-2">
        <Skeleton className="h-4 w-[100px]" />
        <Skeleton className="h-10 w-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-[80px]" />
        <Skeleton className="h-10 w-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-[120px]" />
        <Skeleton className="h-24 w-full" />
      </div>
      <div className="flex space-x-4">
        <Skeleton className="h-10 w-[100px]" />
        <Skeleton className="h-10 w-[100px]" />
      </div>
    </div>
  ),
}

export const LoadingState: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="space-y-3">
        <Skeleton className="h-8 w-[200px]" />
        <Skeleton className="h-4 w-[300px]" />
        <Skeleton className="h-4 w-[250px]" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-3">
          <Skeleton className="h-[200px] w-full rounded-lg" />
          <Skeleton className="h-4 w-[150px]" />
          <Skeleton className="h-4 w-[100px]" />
        </div>
        <div className="space-y-3">
          <Skeleton className="h-[200px] w-full rounded-lg" />
          <Skeleton className="h-4 w-[180px]" />
          <Skeleton className="h-4 w-[120px]" />
        </div>
        <div className="space-y-3">
          <Skeleton className="h-[200px] w-full rounded-lg" />
          <Skeleton className="h-4 w-[160px]" />
          <Skeleton className="h-4 w-[90px]" />
        </div>
      </div>
    </div>
  ),
}

export const CustomSizes: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex items-center space-x-4">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-12 w-48" />
      </div>
      <div className="flex items-center space-x-4">
        <Skeleton className="h-16 w-4" />
        <Skeleton className="h-24 w-6" />
        <Skeleton className="h-32 w-8" />
        <Skeleton className="h-40 w-10" />
        <Skeleton className="h-48 w-12" />
      </div>
    </div>
  ),
}
