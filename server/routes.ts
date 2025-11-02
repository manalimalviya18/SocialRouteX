import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { roadmapRequestSchema } from "@shared/schema";
import { generateRoadmap } from "./gemini";

export async function registerRoutes(app: Express): Promise<Server> {
  // POST /api/generate-roadmap - Generate a social media growth roadmap
  app.post("/api/generate-roadmap", async (req, res) => {
    try {
      // Validate request body
      const validationResult = roadmapRequestSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid request data", 
          details: validationResult.error.issues 
        });
      }

      const data = validationResult.data;
      
      // Generate roadmap using Gemini AI
      const roadmap = await generateRoadmap(data);
      
      return res.json({ roadmap });
    } catch (error) {
      console.error("Error generating roadmap:", error);
      return res.status(500).json({ 
        error: "Failed to generate roadmap",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
