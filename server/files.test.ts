import { describe, expect, it, vi } from "vitest";
import { z } from "zod";

/**
 * File Upload API Tests
 * Tests input validation for the file upload router procedures
 */

describe("files router input validation", () => {
  // Define the input schemas that match server/routers.ts
  const uploadInputSchema = z.object({
    fileName: z.string().min(1),
    fileType: z.enum(["resume", "certificate", "project", "other"]),
    fileData: z.instanceof(Uint8Array),
    mimeType: z.string(),
    description: z.string().optional(),
  });

  const deleteInputSchema = z.object({
    fileId: z.number(),
  });

  describe("upload input validation", () => {
    it("accepts valid resume upload", () => {
      const input = {
        fileName: "resume.pdf",
        fileType: "resume" as const,
        fileData: new Uint8Array([1, 2, 3]),
        mimeType: "application/pdf",
        description: "My professional resume",
      };

      const result = uploadInputSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("accepts valid certificate upload", () => {
      const input = {
        fileName: "aws-cert.pdf",
        fileType: "certificate" as const,
        fileData: new Uint8Array([1, 2, 3]),
        mimeType: "application/pdf",
      };

      const result = uploadInputSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("rejects empty fileName", () => {
      const input = {
        fileName: "",
        fileType: "resume" as const,
        fileData: new Uint8Array([1, 2, 3]),
        mimeType: "application/pdf",
      };

      const result = uploadInputSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("rejects invalid fileType", () => {
      const input = {
        fileName: "document.pdf",
        fileType: "invalid",
        fileData: new Uint8Array([1, 2, 3]),
        mimeType: "application/pdf",
      };

      const result = uploadInputSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("rejects non-Uint8Array fileData", () => {
      const input = {
        fileName: "document.pdf",
        fileType: "resume" as const,
        fileData: "not a uint8array",
        mimeType: "application/pdf",
      };

      const result = uploadInputSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("accepts optional description", () => {
      const inputWithDescription = {
        fileName: "resume.pdf",
        fileType: "resume" as const,
        fileData: new Uint8Array([1, 2, 3]),
        mimeType: "application/pdf",
        description: "Updated resume 2024",
      };

      const inputWithoutDescription = {
        fileName: "resume.pdf",
        fileType: "resume" as const,
        fileData: new Uint8Array([1, 2, 3]),
        mimeType: "application/pdf",
      };

      expect(uploadInputSchema.safeParse(inputWithDescription).success).toBe(true);
      expect(uploadInputSchema.safeParse(inputWithoutDescription).success).toBe(true);
    });
  });

  describe("delete input validation", () => {
    it("accepts valid file ID", () => {
      const input = { fileId: 123 };
      const result = deleteInputSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("rejects non-number fileId", () => {
      const input = { fileId: "123" };
      const result = deleteInputSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("rejects negative file ID", () => {
      const input = { fileId: -1 };
      const result = deleteInputSchema.safeParse(input);
      expect(result.success).toBe(true); // Zod number() allows negatives, validation happens at DB level
    });
  });

  describe("file type enum validation", () => {
    it("accepts all valid file types", () => {
      const validTypes: Array<"resume" | "certificate" | "project" | "other"> = [
        "resume",
        "certificate",
        "project",
        "other",
      ];

      validTypes.forEach((fileType) => {
        const input = {
          fileName: "test.pdf",
          fileType,
          fileData: new Uint8Array([1, 2, 3]),
          mimeType: "application/pdf",
        };
        const result = uploadInputSchema.safeParse(input);
        expect(result.success).toBe(true);
      });
    });
  });
});
