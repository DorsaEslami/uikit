import type { Meta, StoryObj } from "@storybook/react"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "../components/menubar"
import {
  FileTextIcon,
  EditIcon,
  CopyIcon,
  TrashIcon,
  DownloadIcon,
  UploadIcon,
  SettingsIcon,
  HelpCircleIcon,
  KeyboardIcon,
  MoonIcon,
  SunIcon,
  CheckIcon,
} from "lucide-react"

const meta: Meta<typeof Menubar> = {
  title: "Components/Menubar",
  component: Menubar,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            <FileTextIcon className="me-2 size-4" />
            New File
            <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <EditIcon className="me-2 size-4" />
            Edit
            <MenubarShortcut>⌘E</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <CopyIcon className="me-2 size-4" />
            Copy
            <MenubarShortcut>⌘C</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <DownloadIcon className="me-2 size-4" />
            Download
            <MenubarShortcut>⌘S</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <UploadIcon className="me-2 size-4" />
            Upload
            <MenubarShortcut>⌘O</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <TrashIcon className="me-2 size-4" />
            Delete
            <MenubarShortcut>Delete</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            <EditIcon className="me-2 size-4" />
            Undo
            <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <EditIcon className="me-2 size-4" />
            Redo
            <MenubarShortcut>⌘Y</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <CopyIcon className="me-2 size-4" />
            Cut
            <MenubarShortcut>⌘X</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <CopyIcon className="me-2 size-4" />
            Copy
            <MenubarShortcut>⌘C</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <EditIcon className="me-2 size-4" />
            Paste
            <MenubarShortcut>⌘V</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup defaultValue="list">
            <MenubarRadioItem value="list">
              <CheckIcon className="me-2 size-4" />
              List
            </MenubarRadioItem>
            <MenubarRadioItem value="grid">
              Grid View
            </MenubarRadioItem>
            <MenubarRadioItem value="gallery">
              Gallery
            </MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Tools</MenubarTrigger>
        <MenubarContent>
          <MenubarSub>
            <MenubarSubTrigger>Open</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>
                <FileTextIcon className="me-2 size-4" />
                Document
              </MenubarItem>
              <MenubarItem>
                <EditIcon className="me-2 size-4" />
                Image
              </MenubarItem>
              <MenubarItem>
                <CopyIcon className="me-2 size-4" />
                Video
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>
            <SettingsIcon className="me-2 size-4" />
            Settings
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Help</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            <HelpCircleIcon className="me-2 size-4" />
            Help
            <MenubarShortcut>F1</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <KeyboardIcon className="me-2 size-4" />
            Shortcuts
            <MenubarShortcut>⌘?</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <SunIcon className="me-2 size-4" />
            Light Theme
          </MenubarItem>
          <MenubarItem>
            <MoonIcon className="me-2 size-4" />
            Dark Theme
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
}

export const Simple: Story = {
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New</MenubarItem>
          <MenubarItem>Open</MenubarItem>
          <MenubarItem>Save</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Exit</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Copy</MenubarItem>
          <MenubarItem>Paste</MenubarItem>
          <MenubarItem>Cut</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Zoom In</MenubarItem>
          <MenubarItem>Zoom Out</MenubarItem>
          <MenubarItem>Fullscreen</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
}

export const WithActions: Story = {
  render: () => (
    <div className="space-y-4">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>Project</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              <FileTextIcon className="me-2 size-4" />
              New Project
            </MenubarItem>
            <MenubarItem>
              <EditIcon className="me-2 size-4" />
              Edit Project
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem>
              <DownloadIcon className="me-2 size-4" />
              Export
            </MenubarItem>
            <MenubarItem>
              <TrashIcon className="me-2 size-4" />
              Delete Project
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Team</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Add Member</MenubarItem>
            <MenubarItem>Manage Team</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Team Settings</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <div className="flex items-center justify-center p-8 border-2 border-dashed border-muted-foreground/25 rounded-lg">
        <p className="text-muted-foreground">Project content will be displayed here</p>
      </div>
    </div>
  ),
}
