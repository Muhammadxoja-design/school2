import { sql } from "drizzle-orm";
import { pgTable, text, varchar, date, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const students = pgTable("students", {
  id: integer("id").primaryKey(),
  fullName: text("full_name").notNull(),
  birthDate: date("birth_date").notNull(),
  gender: varchar("gender", { length: 20 }).notNull(),
  nationality: varchar("nationality", { length: 100 }).notNull(),
  citizenship: varchar("citizenship", { length: 100 }).notNull(),
  pinfl: varchar("pinfl", { length: 20 }).notNull().unique(),
  documentType: varchar("document_type", { length: 50 }).notNull(),
  documentSeries: varchar("document_series", { length: 20 }),
  documentNumber: varchar("document_number", { length: 50 }).notNull(),
  issuedBy: varchar("issued_by", { length: 255 }),
  organization: varchar("organization", { length: 255 }).notNull(),
  inn: varchar("inn", { length: 20 }),
  region: varchar("region", { length: 100 }).notNull(),
  district: varchar("district", { length: 100 }).notNull(),
  class: varchar("class", { length: 20 }).notNull(),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`)
});

export const attendance = pgTable("attendance", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  studentId: integer("student_id").notNull().references(() => students.id),
  studentName: text("student_name").notNull(),
  class: varchar("class", { length: 20 }).notNull(),
  date: date("date").notNull(),
  status: varchar("status", { length: 20 }).notNull(), // present, absent, late, excused
  time: varchar("time", { length: 10 }),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`)
});

export const classes = pgTable("classes", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  name: varchar("name", { length: 20 }).notNull().unique(),
  teacher: varchar("teacher", { length: 255 }),
  studentCount: integer("student_count").default(0),
  averageGrade: varchar("average_grade", { length: 10 }),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`)
});

export const schoolInfo = pgTable("school_info", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  name: text("name").notNull(),
  established: integer("established"),
  address: text("address"),
  phone: varchar("phone", { length: 50 }),
  email: varchar("email", { length: 100 }),
  website: varchar("website", { length: 100 }),
  directorName: varchar("director_name", { length: 255 }),
  totalStudents: integer("total_students").default(0),
  totalTeachers: integer("total_teachers").default(0),
  totalClasses: integer("total_classes").default(0),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`)
});

export const insertStudentSchema = createInsertSchema(students).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertAttendanceSchema = createInsertSchema(attendance).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertClassSchema = createInsertSchema(classes).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertSchoolInfoSchema = createInsertSchema(schoolInfo).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export type Student = typeof students.$inferSelect;
export type InsertStudent = z.infer<typeof insertStudentSchema>;
export type Attendance = typeof attendance.$inferSelect;
export type InsertAttendance = z.infer<typeof insertAttendanceSchema>;
export type Class = typeof classes.$inferSelect;
export type InsertClass = z.infer<typeof insertClassSchema>;
export type SchoolInfo = typeof schoolInfo.$inferSelect;
export type InsertSchoolInfo = z.infer<typeof insertSchoolInfoSchema>;
