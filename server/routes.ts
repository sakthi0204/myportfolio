import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import { z } from "zod";
import { createGoogleSheetsService } from "./google-sheets";
import { createZohoSheetService } from "./zoho-sheet";
import { sendContactNotification, isEmailConfigured } from "./email-service";

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize configured spreadsheet integrations
  const googleSheetsService = createGoogleSheetsService();
  const zohoSheetService = createZohoSheetService();

  // Contact form submission endpoint with enhanced validation
  app.post("/api/contact", async (req, res) => {
    try {
      // Enhanced input validation and sanitization
      const sanitizedBody = {
        name: typeof req.body.name === 'string' ? req.body.name.trim().slice(0, 100) : '',
        email: typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase().slice(0, 254) : '',
        subject: typeof req.body.subject === 'string' ? req.body.subject.trim().slice(0, 200) : null,
        message: typeof req.body.message === 'string' ? req.body.message.trim().slice(0, 2000) : ''
      };
      
      // Additional security checks
      const suspiciousPatterns = [
        /<script/i, /javascript:/i, /vbscript:/i, /onload/i, /onerror/i,
        /onclick/i, /onmouseover/i, /<iframe/i, /<object/i, /<embed/i
      ];
      
      const checkForSuspiciousContent = (text: string) => {
        return suspiciousPatterns.some(pattern => pattern.test(text));
      };
      
      if (checkForSuspiciousContent(sanitizedBody.name) || 
          checkForSuspiciousContent(sanitizedBody.email) ||
          (sanitizedBody.subject && checkForSuspiciousContent(sanitizedBody.subject)) ||
          checkForSuspiciousContent(sanitizedBody.message)) {
        return res.status(400).json({ 
          message: "Invalid content detected. Please remove any HTML or script tags." 
        });
      }
      
      const contactData = insertContactSchema.parse(sanitizedBody);
      const submittedAt = new Date();
      
      // Save to local storage
      const contact = await storage.createContact(contactData);
      let zohoSheetSaved: boolean | undefined;
      
      // Send email notification
      if (isEmailConfigured()) {
        try {
          await sendContactNotification({
            ...contactData,
            submittedAt
          });
          console.log("Email notification sent successfully");
        } catch (emailError) {
          console.error("Failed to send email notification:", emailError);
          // Continue execution - don't fail the request if email fails
        }
      } else {
        console.log("Email not configured, skipping notification");
      }
      
      // Save to Google Sheets if configured
      if (googleSheetsService) {
        try {
          await googleSheetsService.appendContactToSheet({
            ...contactData,
            submittedAt
          });
          console.log("Contact saved to Google Sheets successfully");
        } catch (sheetsError) {
          console.error("Failed to save to Google Sheets:", sheetsError);
          // Continue execution - don't fail the request if Google Sheets fails
        }
      }

      if (zohoSheetService) {
        zohoSheetSaved = false;
        try {
          await zohoSheetService.appendContactToSheet({
            ...contactData,
            submittedAt
          });
          zohoSheetSaved = true;
          console.log("Contact saved to Zoho Sheet successfully");
        } catch (zohoError) {
          console.error("Failed to save contact to Zoho Sheet:", zohoError);
        }
      }
      
      res.json({ success: true, contact, zohoSheetSaved });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          message: "Invalid contact data", 
          errors: error.errors 
        });
      } else {
        console.error("Contact creation error:", error);
        res.status(500).json({ 
          message: "Failed to save contact message" 
        });
      }
    }
  });

  // Get all contacts (for admin purposes)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getAllContacts();
      res.json(contacts);
    } catch (error) {
      console.error("Get contacts error:", error);
      res.status(500).json({ 
        message: "Failed to retrieve contacts" 
      });
    }
  });

  // Initialize Google Sheets headers (one-time setup endpoint)
  app.post("/api/setup-sheets", async (req, res) => {
    try {
      if (!googleSheetsService) {
        return res.status(400).json({ 
          message: "Google Sheets not configured. Please check environment variables." 
        });
      }

      await googleSheetsService.initializeSheetHeaders();
      res.json({ 
        success: true, 
        message: "Google Sheets headers initialized successfully" 
      });
    } catch (error) {
      console.error("Failed to initialize sheets:", error);
      res.status(500).json({ 
        message: "Failed to initialize Google Sheets headers" 
      });
    }
  });

  // Resume download endpoint
  app.get("/api/resume/download", async (req, res) => {
    try {
      const fs = await import('fs');
      const path = await import('path');
      
      const resumePath = path.resolve('server/assets/resume.pdf');
      
      // Check if resume file exists
      if (!fs.existsSync(resumePath)) {
        return res.status(404).json({ 
          message: "Resume file not found. Please upload a resume file to server/assets/resume.pdf" 
        });
      }
      
      // Set headers for file download
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename="Sakthi_Prakash_Resume.pdf"');
      
      // Stream the file
      const fileStream = fs.createReadStream(resumePath);
      fileStream.pipe(res);
      
    } catch (error) {
      console.error("Resume download error:", error);
      res.status(500).json({ 
        message: "Failed to download resume" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
