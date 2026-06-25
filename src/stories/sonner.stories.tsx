import type { Meta, StoryObj } from "@storybook/react"
import { Toaster } from "../components/sonner"
import { Button } from "../components/button"
import { Card } from "../components/card"
import { toast } from "sonner"
import { CheckIcon } from "lucide-react"

const meta: Meta<typeof Toaster> = {
  title: "Components/Sonner",
  component: Toaster,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="space-y-4">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Toast Notifications</h3>
        <div className="grid grid-cols-2 gap-4">
          <Button onClick={() => toast.success("Operation completed successfully!")}>
            Success
          </Button>
          <Button onClick={() => toast.error("An error occurred!")} variant="destructive">
            Error
          </Button>
          <Button onClick={() => toast.info("This is an information message")} variant="outline">
            Info
          </Button>
          <Button onClick={() => toast.warning("This is a warning")} variant="secondary">
            Warning
          </Button>
        </div>
      </Card>
      <Toaster />
    </div>
  ),
}

export const WithActions: Story = {
  render: () => (
    <div className="space-y-4">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Toast with Actions</h3>
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => toast("File uploaded successfully", {
              action: {
                label: "Undo",
                onClick: () => console.log("Undone")
              }
            })}
          >
            With Undo Button
          </Button>
          <Button
            onClick={() => toast("Changes saved", {
              action: {
                label: "View",
                onClick: () => console.log("View changes")
              }
            })}
            variant="outline"
          >
            With View Button
          </Button>
        </div>
      </Card>
      <Toaster />
    </div>
  ),
}

export const Persistent: Story = {
  render: () => (
    <div className="space-y-4">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Persistent Toast</h3>
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => toast("This toast remains until you close it", {
              duration: Infinity
            })}
          >
            Persistent Toast
          </Button>
          <Button
            onClick={() => toast("This toast closes after 10 seconds", {
              duration: 10000
            })}
            variant="outline"
          >
            10 Seconds
          </Button>
        </div>
      </Card>
      <Toaster />
    </div>
  ),
}

export const WithDescription: Story = {
  render: () => (
    <div className="space-y-4">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Toast with Description</h3>
        <div className="grid grid-cols-1 gap-4">
          <Button
            onClick={() => toast.success("Profile updated", {
              description: "Your changes have been saved and synced across all devices."
            })}
          >
            Success with Description
          </Button>
          <Button
            onClick={() => toast.error("File upload error", {
              description: "The selected file exceeds the limit. Please select a file smaller than 5MB."
            })}
            variant="destructive"
          >
            Error with Description
          </Button>
        </div>
      </Card>
      <Toaster />
    </div>
  ),
}

export const Loading: Story = {
  render: () => (
    <div className="space-y-4">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Loading Toast</h3>
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => {
              toast.loading("Processing...", {
                description: "Please wait for the operation to complete."
              })
            }}
          >
            Start Loading
          </Button>
          <Button
            onClick={() => {
              const id = toast.loading("Uploading...")
              setTimeout(() => {
                toast.success("Upload complete!", { id })
              }, 2000)
            }}
            variant="outline"
          >
            Loading with Result
          </Button>
        </div>
      </Card>
      <Toaster />
    </div>
  ),
}

export const CustomPosition: Story = {
  render: () => (
    <div className="space-y-4">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Custom Position</h3>
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => toast.success("Top-left notification", {
              position: "top-left"
            })}
          >
            Top-Left
          </Button>
          <Button
            onClick={() => toast.success("Top-right notification", {
              position: "top-right"
            })}
          >
            Top-Right
          </Button>
          <Button
            onClick={() => toast.success("Bottom-left notification", {
              position: "bottom-left"
            })}
          >
            Bottom-Left
          </Button>
          <Button
            onClick={() => toast.success("Bottom-right notification", {
              position: "bottom-right"
            })}
          >
            Bottom-Right
          </Button>
        </div>
      </Card>
      <Toaster position="top-left" />
      <Toaster position="top-right" />
      <Toaster position="bottom-left" />
      <Toaster position="bottom-right" />
    </div>
  ),
}

export const RichContent: Story = {
  render: () => (
    <div className="space-y-4">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Rich Content</h3>
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => toast.success(
              <div className="flex items-center gap-2">
                <CheckIcon className="size-4" />
                <span>Operation was successful!</span>
              </div>
            )}
          >
            With Icon
          </Button>
          <Button
            onClick={() => toast.error(
              <div>
                <div className="font-medium">Connection Error</div>
                <div className="text-sm opacity-90">Please check your internet connection</div>
              </div>
            )}
            variant="destructive"
          >
            Multi-line Content
          </Button>
        </div>
      </Card>
      <Toaster />
    </div>
  ),
}

export const FormExample: Story = {
  render: () => (
    <div className="space-y-4">
      <Card className="w-[400px] p-6">
        <h3 className="text-lg font-semibold mb-4">Form Example</h3>
        <div className="space-y-4">
          <Button
            onClick={() => {
              toast.success("Form submitted successfully!", {
                description: "We will contact you soon."
              })
            }}
            className="w-full"
          >
            Submit Form
          </Button>
          <Button
            onClick={() => {
              toast.error("Form submission error", {
                description: "Please fill in all required fields.",
                action: {
                  label: "Check Fields",
                  onClick: () => console.log("Check fields")
                }
              })
            }}
            variant="outline"
            className="w-full"
          >
            Submit with Error
          </Button>
        </div>
      </Card>
      <Toaster />
    </div>
  ),
}

export const MultipleToasts: Story = {
  render: () => (
    <div className="space-y-4">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Multiple Toasts</h3>
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => {
              toast.success("Success 1")
              toast.info("Info 2")
              toast.warning("Warning 3")
            }}
          >
            Show Multiple Toasts
          </Button>
          <Button
            onClick={() => {
              for (let i = 1; i <= 5; i++) {
                toast.success(`Notification ${i}`)
              }
            }}
            variant="outline"
          >
            5 Success Toasts
          </Button>
        </div>
      </Card>
      <Toaster />
    </div>
  ),
}
