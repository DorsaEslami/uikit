"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { 
  CircleCheckIcon, 
  InfoIcon, 
  TriangleAlertIcon, 
  OctagonXIcon, 
  Loader2Icon 
} from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-green-600 dark:text-green-400" />,
        info: <InfoIcon className="size-4 text-blue-600 dark:text-blue-400" />,
        warning: <TriangleAlertIcon className="size-4 text-yellow-600 dark:text-yellow-400" />,
        error: <OctagonXIcon className="size-4 text-red-600 dark:text-red-400" />,
        loading: <Loader2Icon className="size-4 animate-spin text-blue-600 dark:text-blue-400" />,
      }}
      toastOptions={{
        style: {
          background: "var(--popover)",
          color: "var(--popover-foreground)",
          border: "1px solid var(--border)",
        },
        classNames: {
          toast: "!shadow-lg !rounded-xl !p-4 !min-w-[320px] !max-w-md !flex !items-start !gap-3",
          
          success: "!bg-green-50 dark:!bg-green-950/30 !border-green-500/50 !text-green-800 dark:!text-green-200",
          error: "!bg-red-50 dark:!bg-red-950/30 !border-red-500/50 !text-red-800 dark:!text-red-200",
          warning: "!bg-yellow-50 dark:!bg-yellow-950/30 !border-yellow-500/50 !text-yellow-800 dark:!text-yellow-200",
          info: "!bg-blue-50 dark:!bg-blue-950/30 !border-blue-500/50 !text-blue-800 dark:!text-blue-200",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
export { toast } from "sonner"
export type * from "sonner"
