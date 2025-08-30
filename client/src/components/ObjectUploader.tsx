import { useState } from "react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Upload, X } from "lucide-react";

interface ObjectUploaderProps {
  maxNumberOfFiles?: number;
  maxFileSize?: number;
  onGetUploadParameters: () => Promise<{
    method: "PUT";
    url: string;
  }>;
  onComplete?: (result: { uploadURL: string }) => void;
  buttonClassName?: string;
  children: ReactNode;
  currentImageUrl?: string;
  onRemove?: () => void;
}

/**
 * A file upload component that renders as a button and provides upload functionality
 * for feature images.
 * 
 * Features:
 * - Renders as a customizable button that opens file picker
 * - Handles image upload directly to object storage
 * - Shows current image preview if available
 * - Provides remove functionality for existing images
 * 
 * @param props - Component props
 * @param props.maxNumberOfFiles - Maximum number of files allowed (default: 1)
 * @param props.maxFileSize - Maximum file size in bytes (default: 10MB)
 * @param props.onGetUploadParameters - Function to get upload parameters (method and URL)
 * @param props.onComplete - Callback when upload is complete
 * @param props.buttonClassName - Optional CSS class for the button
 * @param props.children - Content to be rendered inside the button
 * @param props.currentImageUrl - Current image URL if any
 * @param props.onRemove - Callback to remove current image
 */
export function ObjectUploader({
  maxNumberOfFiles = 1,
  maxFileSize = 10485760, // 10MB default
  onGetUploadParameters,
  onComplete,
  buttonClassName,
  children,
  currentImageUrl,
  onRemove,
}: ObjectUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file size
    if (file.size > maxFileSize) {
      alert(`File size must be less than ${Math.round(maxFileSize / 1024 / 1024)}MB`);
      return;
    }

    // Validate file type (images only)
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    setIsUploading(true);

    try {
      // Get upload parameters
      const { url } = await onGetUploadParameters();

      // Upload file directly to object storage
      const uploadResponse = await fetch(url, {
        method: 'PUT',
        body: file,
        headers: {
          'Content-Type': file.type,
        },
      });

      if (!uploadResponse.ok) {
        throw new Error('Upload failed');
      }

      // Convert the upload URL to an object path that can be served by our backend
      // Extract the object path from the Google Cloud Storage URL
      const urlObj = new URL(url);
      const pathParts = urlObj.pathname.split('/');
      const objectPath = pathParts.slice(2).join('/'); // Remove bucket name
      const displayUrl = `/objects/${objectPath}`;
      
      // Call completion callback with the serving URL that our backend can handle
      onComplete?.({ uploadURL: displayUrl });
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
      // Reset file input
      event.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      {currentImageUrl && (
        <div className="relative inline-block">
          <img
            src={currentImageUrl}
            alt="Feature image"
            className="w-32 h-24 object-cover rounded border"
          />
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
            >
              <X size={12} />
            </button>
          )}
        </div>
      )}
      
      <div>
        <input
          type="file"
          id="feature-image-upload"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
          disabled={isUploading}
        />
        <label htmlFor="feature-image-upload">
          <Button
            type="button"
            variant="outline"
            className={buttonClassName}
            disabled={isUploading}
            asChild
          >
            <span className="cursor-pointer">
              <Upload className="w-4 h-4 mr-2" />
              {isUploading ? 'Uploading...' : children}
            </span>
          </Button>
        </label>
      </div>
    </div>
  );
}