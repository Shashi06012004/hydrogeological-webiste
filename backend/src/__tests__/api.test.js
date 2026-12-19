import bcrypt from "bcryptjs";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../app.js";
import { Admin } from "../models/Admin.js";
import { seedDatabase } from "../scripts/seedData.js";

let mongo;
const app = createApp();
let adminToken = "";
let editorToken = "";
let createdEnquiryId = "";
let createdFaqId = "";

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  await seedDatabase();

  const passwordHash = await bcrypt.hash("EditorPass!123", 10);
  await Admin.create({
    name: "Content Editor",
    email: "editor@example.com",
    passwordHash,
    role: "editor",
    isActive: true,
  });
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

describe("Groundwater Intelligence Platform API & Security Tests", () => {
  it("GET /api/health returns healthy status", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  it("Exposes only published public content and hides draft projects & stories", async () => {
    const [servicesRes, equipmentRes, projectsRes, storiesRes, faqsRes, settingsRes] =
      await Promise.all([
        request(app).get("/api/services"),
        request(app).get("/api/equipment"),
        request(app).get("/api/projects"),
        request(app).get("/api/success-stories"),
        request(app).get("/api/faqs"),
        request(app).get("/api/settings"),
      ]);

    expect(servicesRes.status).toBe(200);
    expect(servicesRes.body.data.length).toBe(6);

    expect(equipmentRes.status).toBe(200);
    expect(equipmentRes.body.data.length).toBe(4);

    expect(projectsRes.status).toBe(200);
    expect(projectsRes.body.data.length).toBe(0);

    expect(storiesRes.status).toBe(200);
    expect(storiesRes.body.data.length).toBe(0);

    expect(faqsRes.status).toBe(200);
    expect(faqsRes.body.data.length).toBe(8);

    expect(settingsRes.status).toBe(200);
    expect(settingsRes.body.data.phone).toBe("8125376626");
    expect(settingsRes.body.data.secondaryContact.phone).toBe("9949567557");
  });

  it("Validates and saves Telangana/AP customer enquiries with village/mandal/district to MongoDB", async () => {
    const invalidRes = await request(app).post("/api/enquiries").send({
      name: "A",
      phone: "12",
      location: "",
      landType: "Farm",
    });
    expect(invalidRes.status).toBe(400);

    const validRes = await request(app).post("/api/enquiries").send({
      name: "Ramesh Kumar",
      phone: "9876543210",
      village: "Geesugonda",
      mandal: "Geesugonda",
      district: "Warangal",
      landType: "Farm",
      landSize: "4 Acres",
      preferredDate: "2026-12-20",
      service: "Farm Bore Point Survey",
      preferredContact: "WhatsApp",
      message: "Looking for an irrigation borewell survey on 4 acres.",
    });

    expect(validRes.status).toBe(201);
    expect(validRes.body.success).toBe(true);
    expect(validRes.body.data.location).toContain("Warangal");
    createdEnquiryId = validRes.body.data.id;
    expect(createdEnquiryId).toBeTruthy();
  });

  it("Blocks unauthorized and invalid-token requests to admin routes", async () => {
    const unauthDashboard = await request(app).get("/api/admin/dashboard");
    expect(unauthDashboard.status).toBe(401);

    const unauthEnquiries = await request(app).get("/api/enquiries");
    expect(unauthEnquiries.status).toBe(401);

    const badTokenRes = await request(app)
      .get("/api/admin/dashboard")
      .set("Authorization", "Bearer invalid.jwt.token");
    expect(badTokenRes.status).toBe(401);
  });

  it("Authenticates admin without leaking passwordHash and enforces RBAC", async () => {
    const wrongLogin = await request(app).post("/api/auth/login").send({
      email: "admin@example.com",
      password: "WrongPassword999",
    });
    expect(wrongLogin.status).toBe(401);

    const loginRes = await request(app).post("/api/auth/login").send({
      email: "admin@example.com",
      password: "ChangeMeStrongPassword!123",
    });
    expect(loginRes.status).toBe(200);
    expect(loginRes.body.data.token).toBeTruthy();
    expect(loginRes.body.data.admin.passwordHash).toBeUndefined();
    adminToken = loginRes.body.data.token;

    const editorLoginRes = await request(app).post("/api/auth/login").send({
      email: "editor@example.com",
      password: "EditorPass!123",
    });
    expect(editorLoginRes.status).toBe(200);
    editorToken = editorLoginRes.body.data.token;

    const forbiddenSettings = await request(app)
      .put("/api/settings")
      .set("Authorization", `Bearer ${editorToken}`)
      .send({
        businessName: "Attempted Override",
        phone: "1234567890",
      });
    expect(forbiddenSettings.status).toBe(403);
  });

  it("Allows admin to manage enquiries, success stories, testimonials, FAQs, and dashboard metrics", async () => {
    const updateEnq = await request(app)
      .put(`/api/enquiries/${createdEnquiryId}`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        status: "Converted",
        adminNotes: "Site survey scheduled.",
      });
    expect(updateEnq.status).toBe(200);
    expect(updateEnq.body.data.status).toBe("Converted");

    const dashRes = await request(app)
      .get("/api/admin/dashboard")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(dashRes.status).toBe(200);
    expect(dashRes.body.data.counts.totalEnquiries).toBe(1);
    expect(dashRes.body.data.counts.convertedEnquiries).toBe(1);
    expect(dashRes.body.data.counts.totalServices).toBe(6);

    const createdStory = await request(app)
      .post("/api/success-stories")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        title: "Irrigation Farm Survey",
        village: "Atmakur",
        mandal: "Atmakur",
        district: "Hanumakonda",
        landType: "Farm",
        depthFound: "380 ft",
        waterYield: "Verified Farm Flow",
        isVerified: true,
        status: "published",
      });
    expect(createdStory.status).toBe(201);

    const publicStories = await request(app).get("/api/success-stories");
    expect(publicStories.status).toBe(200);
    expect(publicStories.body.data.length).toBe(1);

    await request(app)
      .delete(`/api/success-stories/${createdStory.body.data._id}`)
      .set("Authorization", `Bearer ${adminToken}`);

    const draftTestimonial = await request(app)
      .post("/api/testimonials")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        authorName: "Verified Client",
        location: "Warangal",
        propertyType: "Farm",
        rating: 5,
        quote: "Clear field marking and professional explanation of readings.",
        isVerified: true,
        status: "published",
      });
    expect(draftTestimonial.status).toBe(201);

    const publicTestimonials = await request(app).get("/api/testimonials");
    expect(publicTestimonials.status).toBe(200);
    expect(publicTestimonials.body.data.length).toBe(1);

    await request(app)
      .delete(`/api/testimonials/${draftTestimonial.body.data._id}`)
      .set("Authorization", `Bearer ${adminToken}`);

    const createFaq = await request(app)
      .post("/api/faqs")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        question: "Can surveys be done on rocky terrain?",
        answer: "Yes, geophysical methods evaluate fractured rock zones prior to drilling.",
        category: "General",
        status: "published",
        displayOrder: 10,
      });
    expect(createFaq.status).toBe(201);
    createdFaqId = createFaq.body.data._id;

    const deleteFaq = await request(app)
      .delete(`/api/faqs/${createdFaqId}`)
      .set("Authorization", `Bearer ${adminToken}`);
    expect(deleteFaq.status).toBe(200);
  });

  it("Rejects invalid file types on upload and accepts valid PNG images", async () => {
    const badUpload = await request(app)
      .post("/api/upload")
      .set("Authorization", `Bearer ${adminToken}`)
      .attach("image", Buffer.from("not-an-image"), {
        filename: "payload.txt",
        contentType: "text/plain",
      });
    expect(badUpload.status).toBe(400);

    const png1x1 = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
      "base64"
    );
    const okUpload = await request(app)
      .post("/api/upload")
      .set("Authorization", `Bearer ${adminToken}`)
      .field("folder", "test")
      .attach("image", png1x1, {
        filename: "sample.png",
        contentType: "image/png",
      });
    expect(okUpload.status).toBe(201);
    expect(okUpload.body.data.url).toContain("/uploads/test/");

    await request(app)
      .delete("/api/upload")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ publicId: okUpload.body.data.publicId });
  });

  it("Saves and serves mixed photo & video heroSlides in business settings", async () => {
    const updateRes = await request(app)
      .put("/api/settings")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        businessName: "Telangana & AP Bore Point Survey",
        phone: "8125376626",
        heroSlides: [
          {
            id: "photo-1",
            mediaType: "image",
            url: "/images/hero-deccan-aquifer.jpg",
            label: "Subsurface Aquifer Strata",
            labelTe: "భూగర్భ జల పొరలు",
            durationSeconds: 6,
            displayOrder: 1,
            isActive: true,
          },
          {
            id: "video-1",
            mediaType: "video",
            url: "/uploads/hero/sample-bore.mp4",
            posterUrl: "/images/hero-borewell-strike.jpg",
            label: "Groundwater Bore Video",
            labelTe: "బోర్ నీటి వీడియో",
            durationSeconds: 12,
            displayOrder: 2,
            isActive: true,
          },
        ],
      });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.data.heroSlides.length).toBe(2);
    expect(updateRes.body.data.heroSlides[1].mediaType).toBe("video");

    const publicRes = await request(app).get("/api/settings");
    expect(publicRes.status).toBe(200);
    expect(publicRes.body.data.heroSlides.length).toBe(2);

    const badSlideRes = await request(app)
      .put("/api/settings")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        businessName: "Telangana & AP Bore Point Survey",
        phone: "8125376626",
        heroSlides: [
          {
            id: "bad-1",
            mediaType: "image",
            url: "javascript:alert(1)",
          },
        ],
      });
    expect(badSlideRes.status).toBe(400);
  });
});
