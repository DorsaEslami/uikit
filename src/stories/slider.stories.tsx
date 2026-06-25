import type { Meta, StoryObj } from "@storybook/react"
import { Slider } from "../components/slider"
import { Card } from "../components/card"
import { Label } from "../components/label"
import { Button } from "../components/button"
import { VolumeIcon, SunIcon, WindIcon, DropletIcon } from "lucide-react"

const meta: Meta<typeof Slider> = {
  title: "Components/Slider",
  component: Slider,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card className="w-[350px] p-6">
      <div className="space-y-4">
        <Label htmlFor="volume">Volume</Label>
        <Slider defaultValue={[50]} max={100} step={1} />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0</span>
          <span>50</span>
          <span>100</span>
        </div>
      </div>
    </Card>
  ),
}

export const WithValue: Story = {
  render: () => (
    <Card className="w-[350px] p-6">
      <div className="space-y-4">
        <Label htmlFor="brightness">Brightness</Label>
        <Slider value={[75]} max={100} step={1} />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0</span>
          <span>75</span>
          <span>100</span>
        </div>
      </div>
    </Card>
  ),
}

export const Range: Story = {
  render: () => (
    <Card className="w-[350px] p-6">
      <div className="space-y-4">
        <Label htmlFor="price-range">Price Range</Label>
        <Slider defaultValue={[25, 75]} max={100} step={1} />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0</span>
          <span>25</span>
          <span>75</span>
          <span>100</span>
        </div>
      </div>
    </Card>
  ),
}

export const WithSteps: Story = {
  render: () => (
    <Card className="w-[350px] p-6">
      <div className="space-y-4">
        <Label htmlFor="temperature">Temperature</Label>
        <Slider defaultValue={[20]} min={10} max={40} step={5} />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>10°</span>
          <span>20°</span>
          <span>30°</span>
          <span>40°</span>
        </div>
      </div>
    </Card>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Card className="w-[350px] p-6">
      <div className="space-y-4">
        <Label htmlFor="disabled-slider">Disabled</Label>
        <Slider defaultValue={[50]} max={100} step={1} disabled />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0</span>
          <span>50</span>
          <span>100</span>
        </div>
      </div>
    </Card>
  ),
}

export const Vertical: Story = {
  render: () => (
    <Card className="w-[400px] p-6">
      <div className="space-y-4">
        <Label>Vertical Controls</Label>
        <div className="flex items-center gap-8 h-[200px]">
          <div className="flex flex-col items-center gap-2">
            <VolumeIcon className="size-4" />
            <Slider defaultValue={[70]} max={100} step={1} orientation="vertical" className="h-[150px]" />
            <span className="text-xs text-muted-foreground">Volume</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <SunIcon className="size-4" />
            <Slider defaultValue={[60]} max={100} step={1} orientation="vertical" className="h-[150px]" />
            <span className="text-xs text-muted-foreground">Brightness</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <WindIcon className="size-4" />
            <Slider defaultValue={[40]} max={100} step={1} orientation="vertical" className="h-[150px]" />
            <span className="text-xs text-muted-foreground">Speed</span>
          </div>
        </div>
      </div>
    </Card>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <Card className="w-[350px] p-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <VolumeIcon className="size-4" />
            <Label htmlFor="volume-icon">Volume</Label>
          </div>
          <Slider defaultValue={[50]} max={100} step={1} />
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <DropletIcon className="size-4" />
            <Label htmlFor="humidity-icon">Humidity</Label>
          </div>
          <Slider defaultValue={[30]} max={100} step={1} />
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <WindIcon className="size-4" />
            <Label htmlFor="wind-icon">Wind Speed</Label>
          </div>
          <Slider defaultValue={[20]} max={100} step={1} />
        </div>
      </div>
    </Card>
  ),
}

export const ColorPicker: Story = {
  render: () => (
    <Card className="w-[350px] p-6">
      <div className="space-y-6">
        <Label>Color Picker</Label>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="red" className="text-red-500">Red</Label>
              <span className="text-sm text-muted-foreground">128</span>
            </div>
            <Slider defaultValue={[128]} max={255} step={1} className="data-[slot=slider]:bg-red-500" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="green" className="text-green-500">Green</Label>
              <span className="text-sm text-muted-foreground">64</span>
            </div>
            <Slider defaultValue={[64]} max={255} step={1} className="data-[slot=slider]:bg-green-500" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="blue" className="text-blue-500">Blue</Label>
              <span className="text-sm text-muted-foreground">192</span>
            </div>
            <Slider defaultValue={[192]} max={255} step={1} className="data-[slot=slider]:bg-blue-500" />
          </div>
        </div>
        <div className="w-full h-12 rounded-md bg-[rgb(128,64,192)]" />
      </div>
    </Card>
  ),
}

export const FormExample: Story = {
  render: () => (
    <Card className="w-[400px] p-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Sound Settings</h3>
          <p className="text-sm text-muted-foreground">
            Adjust volume level and related settings
          </p>
        </div>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="master">Master Volume</Label>
              <span className="text-sm text-muted-foreground">75%</span>
            </div>
            <Slider defaultValue={[75]} max={100} step={1} />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="music">Music</Label>
              <span className="text-sm text-muted-foreground">60%</span>
            </div>
            <Slider defaultValue={[60]} max={100} step={1} />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="notifications">Notifications</Label>
              <span className="text-sm text-muted-foreground">40%</span>
            </div>
            <Slider defaultValue={[40]} max={100} step={1} />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="system">System</Label>
              <span className="text-sm text-muted-foreground">50%</span>
            </div>
            <Slider defaultValue={[50]} max={100} step={1} />
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline">Reset</Button>
          <Button>Save Settings</Button>
        </div>
      </div>
    </Card>
  ),
}

export const PriceRange: Story = {
  render: () => (
    <Card className="w-[400px] p-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Price Filter</h3>
          <p className="text-sm text-muted-foreground">
            Select your desired price range
          </p>
        </div>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="price">Price Range</Label>
              <span className="text-sm text-muted-foreground">200,000 - 800,000</span>
            </div>
            <Slider defaultValue={[200000, 800000]} min={0} max={1000000} step={10000} />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0</span>
              <span>500,000</span>
              <span>1,000,000</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="rating">Minimum Rating</Label>
              <span className="text-sm text-muted-foreground">3.5 stars</span>
            </div>
            <Slider defaultValue={[3.5]} min={0} max={5} step={0.5} />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0</span>
              <span>2.5</span>
              <span>5</span>
            </div>
          </div>
        </div>
        
        <Button className="w-full">Apply Filter</Button>
      </div>
    </Card>
  ),
}
