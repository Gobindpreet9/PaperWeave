"use client"

import { useState, useCallback } from "react"
import { Upload, File, X, CheckCircle, AlertCircle } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

export interface FileWithPreview extends File {
  id: string
  preview?: string
  status: 'uploading' | 'success' | 'error'
  progress: number
}

interface FileUploadZoneProps {
  onFilesSelected?: (files: FileWithPreview[]) => void
  acceptedTypes?: string[]
  maxFiles?: number
  maxSize?: number // in MB
}

const ACCEPTED_TYPES = ['.pdf', '.docx', '.epub', '.txt']
const MAX_FILE_SIZE = 10 // MB

export function FileUploadZone({ 
  onFilesSelected,
  acceptedTypes = ACCEPTED_TYPES,
  maxFiles = 5,
  maxSize = MAX_FILE_SIZE
}: FileUploadZoneProps) {
  const [files, setFiles] = useState<FileWithPreview[]>([])
  const [isDragOver, setIsDragOver] = useState(false)

  const processFiles = useCallback((fileList: FileList) => {
    const newFiles: FileWithPreview[] = Array.from(fileList)
      .slice(0, maxFiles - files.length)
      .map((file) => {
        const withMeta = Object.assign(file, {
          id: crypto.randomUUID(),
          status: 'uploading' as const,
          progress: 0,
        }) as FileWithPreview

        return withMeta
      })

    setFiles(prev => [...prev, ...newFiles])
    onFilesSelected?.(newFiles)

    // Simulate upload progress
    newFiles.forEach((file, index) => {
      const interval = setInterval(() => {
        setFiles(prev => prev.map(f => {
          if (f.id === file.id) {
            const newProgress = Math.min(f.progress + Math.random() * 30, 100)
            return {
              ...f,
              name: f.name,
              size: f.size,
              type: f.type,
              lastModified: f.lastModified,
              progress: newProgress,
              status: newProgress === 100 ? 'success' : 'uploading'
            }
          }
          return f
        }))
      }, 200)

      setTimeout(() => {
        clearInterval(interval)
        setFiles(prev => prev.map(f => 
          f.id === file.id
            ? {
                ...f,
                name: f.name,
                size: f.size,
                type: f.type,
                lastModified: f.lastModified,
                progress: 100,
                status: 'success'
              }
            : f
        ))
      }, 2000 + index * 500)
    })
  }, [files.length, maxFiles, onFilesSelected])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const droppedFiles = e.dataTransfer.files
    if (droppedFiles.length > 0) {
      processFiles(droppedFiles)
    }
  }, [processFiles])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files)
    }
  }, [processFiles])

  const removeFile = useCallback((fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId))
  }, [])

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getFileIcon = (fileName?: string) => {
    if (!fileName) return '📦'
    const ext = fileName.split('.').pop()?.toLowerCase()
    switch (ext) {
      case 'pdf': return '📄'
      case 'docx': return '📝'
      case 'epub': return '📖'
      case 'txt': return '📋'
      default: return '📄'
    }
  }

  return (
    <div className="space-y-6">
      {/* Drop Zone */}
      <Card
        className={cn(
          "border-2 border-dashed transition-all duration-300",
          isDragOver
            ? "border-primary bg-primary/5 shadow-[0_20px_70px_-30px_rgba(244,63,94,0.3)]"
            : "border-border/50 bg-background/40 hover:border-primary/60"
        )}
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragOver(true)
        }}
        onDragLeave={() => setIsDragOver(false)}
      >
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <div className={cn(
            "mb-4 rounded-full p-4 transition-colors",
            isDragOver ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
          )}>
            <Upload className="h-8 w-8" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">
              {isDragOver ? "Drop files here" : "Upload your documents"}
            </h3>
            <p className="text-sm text-muted-foreground">
              Drag and drop files here, or click to browse
            </p>
            <p className="text-xs text-muted-foreground">
              Supports: {acceptedTypes.join(', ')} • Max {maxSize}MB per file
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              onClick={() => document.getElementById('file-input')?.click()}
              className="group"
            >
              <Upload className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
              Choose Files
            </Button>
            <span className="text-xs text-muted-foreground">
              or drag and drop
            </span>
          </div>

          <input
            id="file-input"
            type="file"
            multiple
            accept={acceptedTypes.join(',')}
            onChange={handleFileInput}
            className="hidden"
          />
        </CardContent>
      </Card>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">
              Uploaded Files ({files.length})
            </h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFiles([])}
              className="h-auto p-1 text-xs text-muted-foreground hover:text-foreground"
            >
              Clear all
            </Button>
          </div>

          <div className="space-y-2">
            {files.map((file) => (
              <Card key={file.id} className="border-border/50 bg-background/40">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="text-2xl">{getFileIcon(file.name)}</div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground truncate">
                        {file.name ?? 'Unnamed file'}
                      </p>
                      <Badge
                        variant={
                          file.status === 'success' ? 'default' :
                          file.status === 'error' ? 'destructive' : 'secondary'
                        }
                        className="text-xs"
                      >
                        {file.status === 'success' ? 'Ready' :
                         file.status === 'error' ? 'Error' : 'Processing'}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-muted-foreground">
                        {formatFileSize(file.size)}
                      </span>
                      {file.status === 'uploading' && (
                        <div className="flex-1 max-w-32">
                          <Progress value={file.progress} className="h-1" />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {file.status === 'success' && (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    )}
                    {file.status === 'error' && (
                      <AlertCircle className="h-4 w-4 text-destructive" />
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(file.id)}
                      className="h-auto w-auto p-1 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
