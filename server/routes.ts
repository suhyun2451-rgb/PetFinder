import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPetReportSchema, insertAdvertiserApplicationSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // 반려동물 찾기 신청 등록
  app.post("/api/pet-reports", async (req, res) => {
    try {
      const validatedData = insertPetReportSchema.parse(req.body);
      const petReport = await storage.createPetReport(validatedData);
      res.json(petReport);
    } catch (error: any) {
      console.error("Pet report creation error:", error);
      res.status(400).json({ error: error.message || "Invalid data" });
    }
  });

  // 반려동물 찾기 신청 조회 (관리자용)
  app.get("/api/pet-reports", async (req, res) => {
    try {
      const reports = await storage.getAllPetReports();
      res.json(reports);
    } catch (error: any) {
      console.error("Pet reports fetch error:", error);
      res.status(500).json({ error: "Failed to fetch pet reports" });
    }
  });

  // 광고 신청 등록
  app.post("/api/advertiser-applications", async (req, res) => {
    try {
      const validatedData = insertAdvertiserApplicationSchema.parse(req.body);
      const application = await storage.createAdvertiserApplication(validatedData);
      res.json(application);
    } catch (error: any) {
      console.error("Advertiser application creation error:", error);
      res.status(400).json({ error: error.message || "Invalid data" });
    }
  });

  // 광고 신청 조회 (관리자용)
  app.get("/api/advertiser-applications", async (req, res) => {
    try {
      const applications = await storage.getAllAdvertiserApplications();
      res.json(applications);
    } catch (error: any) {
      console.error("Advertiser applications fetch error:", error);
      res.status(500).json({ error: "Failed to fetch advertiser applications" });
    }
  });

  // 관리자 로그인
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (username === "admin" && password === "123456") {
        res.json({ success: true, message: "Login successful" });
      } else {
        res.status(401).json({ success: false, message: "Invalid credentials" });
      }
    } catch (error: any) {
      console.error("Admin login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
