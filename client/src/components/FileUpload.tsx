import { useState } from 'react';
import { Upload, File, Trash2, Download, CheckCircle2, AlertCircle } from 'lucide-react';
import { trpc } from '@/lib/trpc';

type FileType = 'resume' | 'certificate' | 'project' | 'other';

interface FileUploadProps {
  fileType: FileType;
  title: string;
  description?: string;
}

export default function FileUpload({ fileType, title, description }: FileUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileDescription, setFileDescription] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const utils = trpc.useUtils();
  const { data: files = [], isLoading } = trpc.files.list.useQuery();
  const uploadMutation = trpc.files.upload.useMutation({
    onSuccess: () => {
      setUploadSuccess(true);
      setSelectedFile(null);
      setFileDescription('');
      setUploadError(null);
      utils.files.list.invalidate();
      setTimeout(() => setUploadSuccess(false), 3000);
    },
    onError: (error) => {
      setUploadError(error.message || 'Upload failed');
    },
  });
  const deleteMutation = trpc.files.delete.useMutation({
    onSuccess: () => {
      utils.files.list.invalidate();
    },
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setUploadError(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);

      await uploadMutation.mutateAsync({
        fileName: selectedFile.name,
        fileType,
        fileData: uint8Array,
        mimeType: selectedFile.type,
        description: fileDescription,
      });
    } catch (error) {
      console.error('Upload error:', error);
      setUploadError('Failed to upload file');
    } finally {
      setIsUploading(false);
    }
  };

  const fileTypeFiles = files.filter(f => f.fileType === fileType);
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:border-teal-300 transition-colors duration-300">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-teal-100 rounded-lg">
          <Upload className="text-teal-600" size={24} />
        </div>
        <div>
          <h3 className="font-bold text-gray-900">{title}</h3>
          {description && <p className="text-sm text-gray-600">{description}</p>}
        </div>
      </div>

      {/* Upload Area */}
      <div className="mb-6">
        <label className="block mb-3">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-teal-500 hover:bg-teal-50 transition-all duration-300">
            <Upload className="mx-auto text-gray-400 mb-2" size={32} />
            <p className="text-gray-700 font-medium">
              {selectedFile ? selectedFile.name : 'Click to select a file'}
            </p>
            <p className="text-gray-500 text-sm mt-1">or drag and drop</p>
          </div>
          <input
            type="file"
            onChange={handleFileSelect}
            className="hidden"
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
          />
        </label>

        {/* Description */}
        {selectedFile && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description (optional)
            </label>
            <textarea
              value={fileDescription}
              onChange={(e) => setFileDescription(e.target.value)}
              placeholder="Add a description for this file..."
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 resize-none"
            />
          </div>
        )}

        {/* Upload Button */}
        {selectedFile && (
          <div className="flex gap-2">
            <button
              onClick={handleUpload}
              disabled={isUploading}
              className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:bg-gray-400 transition-colors duration-300 font-medium flex items-center justify-center gap-2"
            >
              {isUploading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload size={18} />
                  Upload File
                </>
              )}
            </button>
            <button
              onClick={() => {
                setSelectedFile(null);
                setFileDescription('');
              }}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-300 font-medium"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Messages */}
      {uploadSuccess && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-700">
          <CheckCircle2 size={20} />
          <span className="font-medium">File uploaded successfully!</span>
        </div>
      )}

      {uploadError && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
          <AlertCircle size={20} />
          <span className="font-medium">{uploadError}</span>
        </div>
      )}

      {/* Files List */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">
          Uploaded Files ({fileTypeFiles.length})
        </h4>
        {isLoading ? (
          <p className="text-gray-500 text-sm">Loading files...</p>
        ) : fileTypeFiles.length === 0 ? (
          <p className="text-gray-500 text-sm">No files uploaded yet</p>
        ) : (
          <div className="space-y-2">
            {fileTypeFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <File className="text-teal-600 flex-shrink-0" size={20} />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-gray-900 truncate">{file.fileName}</p>
                    <p className="text-xs text-gray-500">
                      {formatFileSize(file.fileSize)} • {new Date(file.createdAt).toLocaleDateString()}
                    </p>
                    {file.description && (
                      <p className="text-xs text-gray-600 mt-1 truncate">{file.description}</p>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0 ml-2">
                  <a
                    href={file.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-teal-600 hover:bg-teal-100 rounded-lg transition-colors duration-300"
                    title="Download file"
                  >
                    <Download size={18} />
                  </a>
                  <button
                    onClick={() => deleteMutation.mutate({ fileId: file.id })}
                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors duration-300"
                    title="Delete file"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
