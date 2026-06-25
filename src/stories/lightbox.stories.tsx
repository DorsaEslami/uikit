import type { Meta, StoryObj } from "@storybook/react"
import { useState } from "react"
import { Lightbox } from "../components/lightbox"
import { Button } from "../components/button"
import { Card } from "../components/card"
import { ImageIcon, ZoomInIcon, DownloadIcon, MaximizeIcon } from "lucide-react"

const meta: Meta<typeof Lightbox> = {
  title: "Components/Lightbox",
  component: Lightbox,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

const sampleImages = [
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200",
    alt: "Mountain landscape",
    title: "Beautiful mountain scenery",
    description: "Image of snowy mountains at sunset",
  },
  {
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200",
    alt: "Green nature",
    title: "Green forest",
    description: "Dense forest with tall trees",
  },
  {
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200",
    alt: "Lake",
    title: "Peaceful lake",
    description: "Beautiful lake among the mountains",
  },
  {
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
    alt: "Forest",
    title: "Forest path",
    description: "Path through the forest trees",
  },
]

function LightboxExample() {
  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-4">
      <Button onClick={() => setOpen(true)}>
        <ImageIcon className="mr-2 size-4" />
        Open Image Gallery
      </Button>
      <Lightbox
        images={sampleImages}
        open={open}
        onClose={() => setOpen(false)}
      />
    </div>
  )
}

export const Default: Story = {
  render: () => <LightboxExample />,
}

function LightboxWithIndex() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  return (
    <Card className="w-[500px] p-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Image Gallery</h3>
        <div className="grid grid-cols-4 gap-2">
          {sampleImages.map((image, i) => (
            <button
              key={i}
              onClick={() => {
                setIndex(i)
                setOpen(true)
              }}
              className="aspect-square rounded-md overflow-hidden border hover:border-primary transition-colors"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
      <Lightbox
        images={sampleImages}
        open={open}
        onClose={() => setOpen(false)}
        index={index}
      />
    </Card>
  )
}

export const WithThumbnails: Story = {
  render: () => <LightboxWithIndex />,
}

function SingleImageLightbox() {
  const [open, setOpen] = useState(false)

  return (
    <Card className="w-[400px] p-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Single Image</h3>
        <div className="aspect-video rounded-md overflow-hidden border cursor-pointer" onClick={() => setOpen(true)}>
          <img
            src={sampleImages[0].src}
            alt={sampleImages[0].alt}
            className="w-full h-full object-cover"
          />
        </div>
        <p className="text-sm text-muted-foreground">
          Click on the image to view in fullscreen mode
        </p>
      </div>
      <Lightbox
        images={[sampleImages[0]]}
        open={open}
        onClose={() => setOpen(false)}
      />
    </Card>
  )
}

export const SingleImage: Story = {
  render: () => <SingleImageLightbox />,
}

function ProductGallery() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const productImages = [
    {
      src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200",
      alt: "Product - Main view",
      title: "Wireless Headphones",
      description: "Main product view",
    },
    {
      src: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=1200",
      alt: "Product - Side view",
      title: "Wireless Headphones",
      description: "Side product view",
    },
    {
      src: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=1200",
      alt: "Product - Details",
      title: "Wireless Headphones",
      description: "Details and build quality",
    },
  ]

  return (
    <Card className="w-[500px] p-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Premium Wireless Headphones</h3>
          <p className="text-sm text-muted-foreground">
            Price: $2,500,000
          </p>
        </div>

        <div className="aspect-square rounded-md overflow-hidden border cursor-pointer" onClick={() => {
          setIndex(0)
          setOpen(true)
        }}>
          <img
            src={productImages[0].src}
            alt={productImages[0].alt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {productImages.map((image, i) => (
            <button
              key={i}
              onClick={() => {
                setIndex(i)
                setOpen(true)
              }}
              className="aspect-square rounded-md overflow-hidden border hover:border-primary transition-colors"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        <Button className="w-full">Add to Cart</Button>
      </div>
      <Lightbox
        images={productImages}
        open={open}
        onClose={() => setOpen(false)}
        index={index}
      />
    </Card>
  )
}

export const ProductGalleryExample: Story = {
  render: () => <ProductGallery />,
}

function BlogPostGallery() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const blogImages = [
    {
      src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200",
      alt: "Blog image 1",
      title: "Travel to Alborz Mountains",
      description: "Beautiful view of snowy peaks",
    },
    {
      src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200",
      alt: "Blog image 2",
      title: "Northern Nature",
      description: "Dense forests of the north country",
    },
  ]

  return (
    <Card className="w-[600px] p-6">
      <article className="space-y-4">
        <h2 className="text-2xl font-bold">Mountain Travelogue</h2>

        <p className="text-sm text-muted-foreground">
          Written on March 5, 2024
        </p>

        <p className="leading-relaxed">
          In this trip to the Alborz mountains, we saw unique scenery. The white snow
          that covered the peaks created a dreamlike landscape.
        </p>

        <div className="grid grid-cols-2 gap-4">
          {blogImages.map((image, i) => (
            <div
              key={i}
              className="space-y-2 cursor-pointer"
              onClick={() => {
                setIndex(i)
                setOpen(true)
              }}
            >
              <div className="aspect-video rounded-md overflow-hidden border hover:border-primary transition-colors">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-muted-foreground text-center">
                {image.description}
              </p>
            </div>
          ))}
        </div>

        <p className="leading-relaxed">
          The northern forests also provided a peaceful atmosphere with their lush greenery.
          This trip was one of our most memorable experiences.
        </p>
      </article>
      <Lightbox
        images={blogImages}
        open={open}
        onClose={() => setOpen(false)}
        index={index}
      />
    </Card>
  )
}

export const BlogPost: Story = {
  render: () => <BlogPostGallery />,
}

function PortfolioGallery() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const portfolioImages = Array.from({ length: 9 }, (_, i) => ({
    src: `https://images.unsplash.com/photo-${1506905925346 + i * 1000000}?w=800`,
    alt: `Portfolio ${i + 1}`,
    title: `Project ${i + 1}`,
    description: `Description for project ${i + 1}`,
  }))

  return (
    <Card className="w-[700px] p-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold">Portfolio</h3>
          <p className="text-sm text-muted-foreground">
            Collection of completed projects
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {portfolioImages.map((image, i) => (
            <button
              key={i}
              onClick={() => {
                setIndex(i)
                setOpen(true)
              }}
              className="aspect-square rounded-md overflow-hidden border hover:border-primary transition-all hover:scale-105"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
      <Lightbox
        images={portfolioImages}
        open={open}
        onClose={() => setOpen(false)}
        index={index}
      />
    </Card>
  )
}

export const Portfolio: Story = {
  render: () => <PortfolioGallery />,
}

function WithZoomFeature() {
  const [open, setOpen] = useState(false)

  return (
    <Card className="w-[500px] p-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <ZoomInIcon className="size-5" />
            Image Zoom Feature
          </h3>
          <p className="text-sm text-muted-foreground">
            You can zoom on images using mouse, touchpad, or touch gestures
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {sampleImages.slice(0, 2).map((image, i) => (
            <button
              key={i}
              onClick={() => setOpen(true)}
              className="aspect-square rounded-md overflow-hidden border hover:border-primary transition-colors"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        <div className="bg-muted p-4 rounded-md space-y-2">
          <p className="text-sm font-medium">How to use zoom:</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Double click: Quick zoom</li>
            <li>• Mouse scroll: Gradual zoom</li>
            <li>• Pinch (mobile): Zoom with two fingers</li>
            <li>• Drag: Move zoomed image</li>
          </ul>
        </div>
      </div>
      <Lightbox
        images={sampleImages}
        open={open}
        onClose={() => setOpen(false)}
        enableZoom={true}
      />
    </Card>
  )
}

export const WithZoom: Story = {
  render: () => <WithZoomFeature />,
}

function WithDownloadFeature() {
  const [open, setOpen] = useState(false)

  const downloadableImages = sampleImages.map(img => ({
    ...img,
    download: true
  }))

  return (
    <Card className="w-[500px] p-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <DownloadIcon className="size-5" />
            Image Download Feature
          </h3>
          <p className="text-sm text-muted-foreground">
            Download button is shown in the toolbar
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {downloadableImages.slice(0, 2).map((image, i) => (
            <button
              key={i}
              onClick={() => setOpen(true)}
              className="aspect-square rounded-md overflow-hidden border hover:border-primary transition-colors"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        <div className="bg-muted p-4 rounded-md">
          <p className="text-sm font-medium mb-2">Features:</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Download button in toolbar</li>
            <li>• Download in original quality</li>
            <li>• Support for all image formats</li>
          </ul>
        </div>
      </div>
      <Lightbox
        images={downloadableImages}
        open={open}
        onClose={() => setOpen(false)}
        enableDownload={true}
      />
    </Card>
  )
}

export const WithDownload: Story = {
  render: () => <WithDownloadFeature />,
}

function WithFullscreenFeature() {
  const [open, setOpen] = useState(false)

  return (
    <Card className="w-[500px] p-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <MaximizeIcon className="size-5" />
            Fullscreen Mode
          </h3>
          <p className="text-sm text-muted-foreground">
            View images in fullscreen mode for better experience
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {sampleImages.slice(0, 2).map((image, i) => (
            <button
              key={i}
              onClick={() => setOpen(true)}
              className="aspect-square rounded-md overflow-hidden border hover:border-primary transition-colors"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        <div className="bg-muted p-4 rounded-md">
          <p className="text-sm font-medium mb-2">How to use:</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Click on fullscreen button</li>
            <li>• Press F key to enter/exit</li>
            <li>• ESC to exit fullscreen</li>
          </ul>
        </div>
      </div>
      <Lightbox
        images={sampleImages}
        open={open}
        onClose={() => setOpen(false)}
        enableFullscreen={true}
      />
    </Card>
  )
}

export const WithFullscreen: Story = {
  render: () => <WithFullscreenFeature />,
}

function AllFeaturesEnabled() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const featuredImages = sampleImages.map(img => ({
    ...img,
    download: true
  }))

  return (
    <Card className="w-[600px] p-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold">All Features Enabled</h3>
          <p className="text-sm text-muted-foreground">
            Displaying all lightbox features simultaneously
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {featuredImages.map((image, i) => (
            <button
              key={i}
              onClick={() => {
                setIndex(i)
                setOpen(true)
              }}
              className="aspect-square rounded-md overflow-hidden border hover:border-primary transition-all hover:scale-105"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-muted p-4 rounded-md space-y-2">
            <p className="text-sm font-medium">Enabled features:</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>✓ Image zoom</li>
              <li>✓ Image download</li>
              <li>✓ Fullscreen mode</li>
              <li>✓ Thumbnail display</li>
              <li>✓ Title and descriptions</li>
              <li>✓ Image counter</li>
            </ul>
          </div>

          <div className="bg-muted p-4 rounded-md space-y-2">
            <p className="text-sm font-medium">Keyboard shortcuts:</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>← → : Previous/Next image</li>
              <li>ESC : Close</li>
              <li>F : Fullscreen</li>
              <li>Home/End : First/Last</li>
            </ul>
          </div>
        </div>
      </div>
      <Lightbox
        images={featuredImages}
        open={open}
        onClose={() => setOpen(false)}
        index={index}
        enableZoom={true}
        enableDownload={true}
        enableFullscreen={true}
        enableThumbnails={true}
        enableCaptions={true}
        enableCounter={true}
      />
    </Card>
  )
}

export const AllFeatures: Story = {
  render: () => <AllFeaturesEnabled />,
}

function WithCaptionsAndCounter() {
  const [open, setOpen] = useState(false)

  return (
    <Card className="w-[500px] p-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Title, Description, and Counter</h3>
          <p className="text-sm text-muted-foreground">
            Display image information and current position
          </p>
        </div>

        <Button onClick={() => setOpen(true)} className="w-full">
          <ImageIcon className="mr-2 size-4" />
          View Gallery with Descriptions
        </Button>

        <div className="bg-muted p-4 rounded-md">
          <p className="text-sm font-medium mb-2">Displayed information:</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Image title at top</li>
            <li>• Image description at bottom</li>
            <li>• Counter (1 of 4)</li>
          </ul>
        </div>
      </div>
      <Lightbox
        images={sampleImages}
        open={open}
        onClose={() => setOpen(false)}
        enableCaptions={true}
        enableCounter={true}
      />
    </Card>
  )
}

export const WithCaptionsCounter: Story = {
  render: () => <WithCaptionsAndCounter />,
}

function WithVideoSupport() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const mixedMedia = [
    {
      src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200",
      alt: "Mountain image",
      title: "Mountain landscape",
      description: "Beautiful image of snowy mountains",
    },
    {
      type: "video" as const,
      width: 1920,
      height: 1080,
      poster: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200",
      sources: [
        {
          src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          type: "video/mp4",
        },
      ],
      title: "Sample video",
      description: "A demo video",
    },
    {
      src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200",
      alt: "Lake",
      title: "Peaceful lake",
      description: "Beautiful lake among the mountains",
    },
    {
      type: "video" as const,
      width: 1920,
      height: 1080,
      poster: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
      sources: [
        {
          src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
          type: "video/mp4",
        },
      ],
      title: "Second video",
      description: "Another demo video",
    },
  ]

  return (
    <Card className="w-[600px] p-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold">Image and Video Support</h3>
          <p className="text-sm text-muted-foreground">
            Display images and videos simultaneously in one gallery
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {mixedMedia.map((item, i) => (
            <button
              key={i}
              onClick={() => {
                setIndex(i)
                setOpen(true)
              }}
              className="aspect-square rounded-md overflow-hidden border hover:border-primary transition-all hover:scale-105 relative"
            >
              <img
                src={item.type === "video" ? item.poster : item.src}
                alt={item.type === "video" ? item.title : item.alt}
                className="w-full h-full object-cover"
              />
              {item.type === "video" && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <div className="size-12 rounded-full bg-white/90 flex items-center justify-center">
                    <svg className="size-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="bg-muted p-4 rounded-md space-y-2">
          <p className="text-sm font-medium">Video features:</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Auto-play video in lightbox</li>
            <li>• Playback controls (Play, Pause, Volume)</li>
            <li>• Support for various video formats</li>
            <li>• Show poster before playback</li>
            <li>• Combine images and videos in one gallery</li>
          </ul>
        </div>
      </div>
      <Lightbox
        images={mixedMedia}
        open={open}
        onClose={() => setOpen(false)}
        index={index}
        enableVideo={true}
        enableFullscreen={true}
        enableCaptions={true}
        enableCounter={true}
      />
    </Card>
  )
}

export const WithVideo: Story = {
  render: () => <WithVideoSupport />,
}

function WithShareFeature() {
  const [open, setOpen] = useState(false)

  return (
    <Card className="w-[500px] p-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Sharing Feature</h3>
          <p className="text-sm text-muted-foreground">
            Share images on social media and messaging apps
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {sampleImages.slice(0, 2).map((image, i) => (
            <button
              key={i}
              onClick={() => setOpen(true)}
              className="aspect-square rounded-md overflow-hidden border hover:border-primary transition-colors"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        <div className="bg-muted p-4 rounded-md space-y-2">
          <p className="text-sm font-medium">Sharing methods:</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Share button in toolbar</li>
            <li>• Copy image link</li>
            <li>• Share on social media</li>
            <li>• Send via email</li>
          </ul>
        </div>
      </div>
      <Lightbox
        images={sampleImages}
        open={open}
        onClose={() => setOpen(false)}
        enableShare={true}
        enableDownload={true}
        enableFullscreen={true}
      />
    </Card>
  )
}

export const WithShare: Story = {
  render: () => <WithShareFeature />,
}

function AllPluginsEnabled() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const allFeaturesImages = sampleImages.map(img => ({
    ...img,
    download: true
  }))

  return (
    <Card className="w-[700px] p-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold">All Plugins Enabled</h3>
          <p className="text-sm text-muted-foreground">
            Complete display of all lightbox features with all plugins
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {allFeaturesImages.map((image, i) => (
            <button
              key={i}
              onClick={() => {
                setIndex(i)
                setOpen(true)
              }}
              className="aspect-square rounded-md overflow-hidden border hover:border-primary transition-all hover:scale-105"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-muted p-4 rounded-md space-y-2">
            <p className="text-sm font-medium">Display plugins:</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>✓ Image zoom</li>
              <li>✓ Thumbnails</li>
              <li>✓ Title and descriptions</li>
              <li>✓ Counter</li>
            </ul>
          </div>

          <div className="bg-muted p-4 rounded-md space-y-2">
            <p className="text-sm font-medium">Functional plugins:</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>✓ Download</li>
              <li>✓ Sharing</li>
              <li>✓ Fullscreen</li>
              <li>✓ Video support</li>
            </ul>
          </div>

          <div className="bg-muted p-4 rounded-md space-y-2">
            <p className="text-sm font-medium">Keyboard shortcuts:</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>← → : Navigation</li>
              <li>ESC : Close</li>
              <li>F : Fullscreen</li>
              <li>Home/End : First/Last</li>
            </ul>
          </div>
        </div>
      </div>
      <Lightbox
        images={allFeaturesImages}
        open={open}
        onClose={() => setOpen(false)}
        index={index}
        enableZoom={true}
        enableDownload={true}
        enableFullscreen={true}
        enableThumbnails={true}
        enableCaptions={true}
        enableCounter={true}
        enableShare={true}
      />
    </Card>
  )
}

export const AllPlugins: Story = {
  render: () => <AllPluginsEnabled />,
}
