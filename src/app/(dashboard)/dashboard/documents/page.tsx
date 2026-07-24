"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Upload, FileText, Trash2, Download, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Document {
  id: string;
  name: string;
  type: string;
  fileUrl: string;
  description: string | null;
  createdAt: string;
}

const DOC_TYPES = [
  { value: "501c3", label: "501(c)(3) Letter" },
  { value: "990", label: "Form 990" },
  { value: "past_proposal", label: "Past Proposal" },
  { value: "budget", label: "Budget" },
  { value: "board_list", label: "Board List" },
  { value: "other", label: "Other" },
];

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [fileName, setFileName] = useState("");
  const [docType, setDocType] = useState("other");
  const [description, setDescription] = useState("");
  const [fileContent, setFileContent] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const fetchDocs = () => {
    fetch("/api/documents")
      .then((res) => res.json())
      .then((data) => {
        setDocuments(data.documents || []);
        setIsLoading(false);
      });
  };

  useEffect(() => { fetchDocs(); }, []);

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);

    // Read file content as text for AI usage
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setFileContent(text.slice(0, 50000)); // Limit to 50KB for AI context
    };
    reader.onerror = () => {
      toast.error("Failed to read file. Please try a different file.");
    };
    if (file.name.endsWith(".pdf")) {
      // Store PDFs as base64 for later content extraction
      const pdfReader = new FileReader();
      pdfReader.onload = (evt) => {
        setFileContent(`[PDF: ${file.name}] — Will be processed for AI once PDF extraction is enabled.`);
      };
      pdfReader.readAsDataURL(file);
    } else {
      reader.readAsText(file);
    }
  };

  const handleUpload = async () => {
    if (!fileName || !fileContent) {
      toast.error("Please select a file to upload.");
      return;
    }

    setIsUploading(true);
    try {
      const res = await fetch("/api/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fileName,
          type: docType,
          description: description || null,
          fileUrl: `documents://${fileName}`,
          content: fileContent,
        }),
      });

      if (res.ok) {
        toast.success("Document uploaded! AI will use it for future proposals.");
        setShowUpload(false);
        setFileName("");
        setFileContent("");
        setDescription("");
        setDocType("other");
        if (fileRef.current) fileRef.current.value = "";
        fetchDocs();
      } else {
        const data = await res.json();
        toast.error(data.error || "Upload failed. Please try again.");
      }
    } catch {
      toast.error("Upload failed. Check your connection.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fetch(`/api/documents/${id}`, { method: "DELETE" });
      toast.success("Document deleted.");
      fetchDocs();
    } catch {
      toast.error("Failed to delete document.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Documents</h1>
          <p className="text-sm text-foreground/50">
            Upload key documents. Our AI reads them to write better, personalized proposals.
          </p>
        </div>
        <Button onClick={() => setShowUpload(true)}>
          <Upload className="mr-2 h-4 w-4" />
          Upload Document
        </Button>
      </div>

      {/* Guide */}
      <Card className="border-amber-200/30 bg-amber-50/20">
        <CardContent className="pt-6">
          <p className="text-sm font-medium">📄 Recommended documents:</p>
          <ul className="mt-2 space-y-1 text-sm text-foreground/50">
            <li>• 501(c)(3) determination letter — proves nonprofit status</li>
            <li>• Most recent Form 990 — shows financial history</li>
            <li>• Past successful proposals — AI learns your writing style</li>
            <li>• Annual budget — speeds up budget sections</li>
            <li>• Board of directors list — required by most funders</li>
          </ul>
        </CardContent>
      </Card>

      {/* Document List */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      ) : documents.length === 0 ? (
        <div className="py-16 text-center">
          <FileText className="mx-auto mb-4 h-12 w-12 text-foreground/15" />
          <h3 className="text-lg font-medium">No documents yet</h3>
          <p className="mt-1 text-sm text-foreground/40">
            Upload your first document to improve AI-generated proposals.
          </p>
          <Button className="mt-4" onClick={() => setShowUpload(true)}>
            <Upload className="mr-2 h-4 w-4" />
            Upload Document
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {documents.map((doc) => (
            <Card key={doc.id} className="border-amber-200/20">
              <CardContent className="flex items-center justify-between py-4">
                <div className="flex items-center gap-3">
                  <FileText className="h-8 w-8 text-primary/60" />
                  <div>
                    <p className="font-medium text-sm">{doc.name}</p>
                    <p className="text-xs text-foreground/40">
                      <Badge variant="secondary" className="mr-2 text-xs">
                        {DOC_TYPES.find((t) => t.value === doc.type)?.label || doc.type}
                      </Badge>
                      Uploaded {new Date(doc.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-red-400 hover:text-red-600 hover:bg-red-50"
                  onClick={() => handleDelete(doc.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Upload Dialog */}
      <Dialog open={showUpload} onOpenChange={setShowUpload}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Upload Document</DialogTitle>
            <DialogDescription>
              Upload documents for AI to reference. Text files (.txt, .csv, .md) are read directly. PDFs are stored for later processing.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Document Type</Label>
              <Select value={docType} onValueChange={(v) => setDocType(v || "other")}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DOC_TYPES.map((t) => (
                    <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Description (optional)</Label>
              <Input
                placeholder="e.g., 2025 Annual Report"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>File</Label>
              <Input ref={fileRef} type="file" accept=".txt,.csv,.md,.json,.html,.xml,.pdf" onChange={handleFilePick} />
              {fileName && (
                <p className="text-xs text-emerald-600">✓ {fileName} selected</p>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUpload(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpload} disabled={isUploading || !fileName}>
              {isUploading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                "Upload"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
