import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/shared/page-header"
import { FileUploadZone } from "@/components/upload/file-upload-zone"
import { UrlInput } from "@/components/upload/url-input"

const supportedFormats = [
  {
    type: "PDF Documents",
    description: "Research papers, reports, books, and articles",
    formats: [".pdf"],
    icon: "📄"
  },
  {
    type: "Word Documents", 
    description: "Microsoft Word documents and drafts",
    formats: [".docx"],
    icon: "📝"
  },
  {
    type: "E-books",
    description: "EPUB format books and publications",
    formats: [".epub"],
    icon: "📖"
  },
  {
    type: "Text Files",
    description: "Plain text documents and notes",
    formats: [".txt"],
    icon: "📋"
  }
]

const processingSteps = [
  {
    step: 1,
    title: "Content extraction",
    description: "Extract and clean text while preserving structure"
  },
  {
    step: 2,
    title: "Chapter detection",
    description: "Identify table of contents and section breaks"
  },
  {
    step: 3,
    title: "Ready for audio",
    description: "Content prepared for voice generation"
  }
]

export default function UploadPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-8">
      <PageHeader
        title="Upload Your Content"
        description="Transform any document or article into premium audio. Upload files or paste URLs to get started."
        badge="Content Ingestion"
        icon="📄"
      />

      <div className="mt-12 space-y-12">
        {/* File Upload Section */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-foreground">Upload Documents</h2>
            <p className="text-muted-foreground">
              Drag and drop your files or click to browse. We support multiple document formats.
            </p>
          </div>
          
          <FileUploadZone />
        </section>

        <div className="flex items-center gap-4">
          <Separator className="flex-1" />
          <span className="text-sm text-muted-foreground font-medium">OR</span>
          <Separator className="flex-1" />
        </div>

        {/* URL Input Section */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-foreground">Extract from Web</h2>
            <p className="text-muted-foreground">
              Paste any article URL and we'll automatically extract the main content.
            </p>
          </div>
          
          <UrlInput />
        </section>

        {/* Information Cards */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Supported Formats */}
          <Card className="border-border/50 bg-background/40">
            <CardHeader>
              <CardTitle className="text-xl">Supported Formats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {supportedFormats.map((format) => (
                <div key={format.type} className="flex items-start gap-3">
                  <div className="text-2xl">{format.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-foreground">{format.type}</h4>
                      <Badge variant="outline" className="text-xs">
                        {format.formats.join(", ")}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {format.description}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Processing Steps */}
          <Card className="border-border/50 bg-background/40">
            <CardHeader>
              <CardTitle className="text-xl">How It Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {processingSteps.map((step) => (
                <div key={step.step} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-semibold">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground mb-1">
                      {step.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}