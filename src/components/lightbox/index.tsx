import Lightbox, { type LightboxProps } from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"
import { cn } from "@/utils/index"
import {
  Captions,
  Download,
  Fullscreen,
  Thumbnails,
  Zoom,
  Counter,
  Video,
  Share
} from "yet-another-react-lightbox/plugins"
import "yet-another-react-lightbox/plugins/captions.css"
import "yet-another-react-lightbox/plugins/thumbnails.css"
import "yet-another-react-lightbox/plugins/counter.css"

export interface LightboxSlide {
  src?: string
  alt?: string
  title?: string
  description?: string
  download?: string | boolean
  type?: "image" | "video"
  width?: number
  height?: number
  poster?: string
  sources?: Array<{
    src: string
    type: string
  }>
}

export interface LightboxComponentProps extends Partial<Omit<LightboxProps, "open" | "close" | "slides" | "className">> {
  images: Array<LightboxSlide>
  open?: boolean
  onClose?: () => void
  className?: string
  enableZoom?: boolean
  enableDownload?: boolean
  enableFullscreen?: boolean
  enableThumbnails?: boolean
  enableCaptions?: boolean
  enableCounter?: boolean
  enableVideo?: boolean
  enableShare?: boolean
}

function LightboxComponent({
  images,
  open = false,
  onClose,
  className,
  enableZoom = false,
  enableDownload = false,
  enableFullscreen = false,
  enableThumbnails = false,
  enableCaptions = false,
  enableCounter = false,
  enableVideo = false,
  enableShare = false,
  ...props
}: LightboxComponentProps) {
  const slides = images.map((image) => {
    if (image.type === "video" && image.sources) {
      return {
        type: "video" as const,
        width: image.width || 1920,
        height: image.height || 1080,
        poster: image.poster,
        sources: image.sources,
        title: image.title,
        description: image.description,
      }
    }
    return {
      src: image.src || "",
      alt: image.alt,
      title: image.title,
      description: image.description,
      download: image.download,
    }
  })

  const plugins = []
  if (enableZoom) plugins.push(Zoom)
  if (enableDownload) plugins.push(Download)
  if (enableFullscreen) plugins.push(Fullscreen)
  if (enableThumbnails) plugins.push(Thumbnails)
  if (enableCaptions) plugins.push(Captions)
  if (enableCounter) plugins.push(Counter)
  if (enableVideo) plugins.push(Video)
  if (enableShare) plugins.push(Share)

  const persianLabels = {
    Close: "بستن",
    Next: "بعدی",
    Previous: "قبلی",
    Zoom_in: "بزرگنمایی",
    Zoom_out: "کوچک‌نمایی",
    Download: "دانلود",
    Fullscreen: "تمام صفحه",
    Exit_Fullscreen: "خروج از تمام صفحه",
    Share: "اشتراک‌گذاری",
    Play: "پخش",
    Pause: "توقف",
    Mute: "بی‌صدا",
    Unmute: "صدادار",
    Loading: "در حال بارگذاری...",
  }

  return (
    <Lightbox
      open={open}
      close={onClose}
      slides={slides}
      plugins={plugins}
      labels={persianLabels}
      className={cn(className)}
      {...props}
    />
  )
}

export { LightboxComponent as Lightbox }
