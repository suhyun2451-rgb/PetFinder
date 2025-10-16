import { 
  type User, 
  type InsertUser,
  type PetReport,
  type InsertPetReport,
  type AdvertiserApplication,
  type InsertAdvertiserApplication,
  users,
  petReports,
  advertiserApplications
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createPetReport(report: InsertPetReport): Promise<PetReport>;
  getAllPetReports(): Promise<PetReport[]>;
  
  createAdvertiserApplication(application: InsertAdvertiserApplication): Promise<AdvertiserApplication>;
  getAllAdvertiserApplications(): Promise<AdvertiserApplication[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createPetReport(report: InsertPetReport): Promise<PetReport> {
    const [petReport] = await db
      .insert(petReports)
      .values(report)
      .returning();
    return petReport;
  }

  async getAllPetReports(): Promise<PetReport[]> {
    return await db.select().from(petReports).orderBy(desc(petReports.createdAt));
  }

  async createAdvertiserApplication(application: InsertAdvertiserApplication): Promise<AdvertiserApplication> {
    const [advertiserApp] = await db
      .insert(advertiserApplications)
      .values(application)
      .returning();
    return advertiserApp;
  }

  async getAllAdvertiserApplications(): Promise<AdvertiserApplication[]> {
    return await db.select().from(advertiserApplications).orderBy(desc(advertiserApplications.createdAt));
  }
}

export const storage = new DatabaseStorage();
