import { type User, type InsertUser, type SolarData, type InsertSolarData } from "@shared/schema";
import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  verifyPassword(password: string, hashedPassword: string): Promise<boolean>;
  
  // Solar data methods
  getSolarDataByUserId(userId: string): Promise<SolarData[]>;
  createSolarData(data: InsertSolarData): Promise<SolarData>;
  getLatestSolarData(userId: string): Promise<SolarData | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private solarData: Map<string, SolarData>;

  constructor() {
    this.users = new Map();
    this.solarData = new Map();
    this.seedData();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const hashedPassword = await bcrypt.hash(insertUser.password, 10);
    const user: User = { 
      ...insertUser, 
      id, 
      password: hashedPassword, 
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  async getSolarDataByUserId(userId: string): Promise<SolarData[]> {
    return Array.from(this.solarData.values())
      .filter(data => data.userId === userId)
      .sort((a, b) => (b.timestamp?.getTime() || 0) - (a.timestamp?.getTime() || 0));
  }

  async createSolarData(data: InsertSolarData): Promise<SolarData> {
    const id = randomUUID();
    const solarDataRecord: SolarData = {
      ...data,
      id,
      timestamp: new Date(),
    };
    this.solarData.set(id, solarDataRecord);
    return solarDataRecord;
  }

  async getLatestSolarData(userId: string): Promise<SolarData | undefined> {
    const userSolarData = await this.getSolarDataByUserId(userId);
    return userSolarData[0]; // Already sorted by timestamp desc
  }

  private async seedData() {
    // Create demo user
    const demoUser = await this.createUser({
      username: "demo",
      email: "demo@example.com",
      password: "password123"
    });

    // Generate sample solar data for the demo user
    const now = new Date();
    for (let i = 0; i < 24; i++) {
      const timestamp = new Date(now.getTime() - (i * 60 * 60 * 1000)); // Each hour back
      const hour = timestamp.getHours();
      
      // Simulate realistic solar panel data based on time of day
      const isDaylight = hour >= 6 && hour <= 18;
      const peakHours = hour >= 10 && hour <= 14;
      
      let irradiance = 0;
      let power = 0;
      let current = 0;
      
      if (isDaylight) {
        if (peakHours) {
          irradiance = 700 + Math.random() * 300; // 700-1000 W/m²
          power = 2.0 + Math.random() * 1.0; // 2-3 kW
          current = 6 + Math.random() * 3; // 6-9 A
        } else {
          irradiance = 200 + Math.random() * 500; // 200-700 W/m²
          power = 0.5 + Math.random() * 1.5; // 0.5-2 kW
          current = 1 + Math.random() * 5; // 1-6 A
        }
      }

      await this.createSolarData({
        userId: demoUser.id,
        temperature: 20 + Math.random() * 20, // 20-40°C
        humidity: 40 + Math.random() * 40, // 40-80%
        current,
        solarIrradiance: irradiance,
        powerGeneration: power,
        timeInt: hour,
        quarterHour: Math.floor(timestamp.getMinutes() / 15),
        dailyYieldSameTimeYesterdayDiff: -0.5 + Math.random() * 1, // -0.5 to 0.5 kWh
        averageDailyYieldSummary: 15 + Math.random() * 10, // 15-25 kWh
        dependentTemperature: 20 + Math.random() * 20,
        temperatureIrradiation: irradiance * 0.001, // Normalized
        temperatureTimeOfDay: hour / 24 // 0-1 normalized
      });
    }
  }
}

export const storage = new MemStorage();
