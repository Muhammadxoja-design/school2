import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertStudentSchema, insertAttendanceSchema, insertClassSchema, insertSchoolInfoSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Students routes
  app.get("/api/students", async (req, res) => {
    try {
      const { search, class: className } = req.query;
      
      let students;
      if (search) {
        students = await storage.searchStudents(search as string);
      } else if (className) {
        students = await storage.getStudentsByClass(className as string);
      } else {
        students = await storage.getStudents();
      }
      
      res.json(students);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch students" });
    }
  });

  app.get("/api/students/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const student = await storage.getStudent(id);
      
      if (!student) {
        return res.status(404).json({ error: "Student not found" });
      }
      
      res.json(student);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch student" });
    }
  });

  app.post("/api/students", async (req, res) => {
    try {
      const validatedData = insertStudentSchema.parse(req.body);
      const student = await storage.createStudent(validatedData);
      res.status(201).json(student);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create student" });
    }
  });

  app.put("/api/students/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validatedData = insertStudentSchema.partial().parse(req.body);
      const student = await storage.updateStudent(id, validatedData);
      
      if (!student) {
        return res.status(404).json({ error: "Student not found" });
      }
      
      res.json(student);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update student" });
    }
  });

  app.delete("/api/students/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteStudent(id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Student not found" });
      }
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete student" });
    }
  });

  // Attendance routes
  app.get("/api/attendance", async (req, res) => {
    try {
      const { date, class: className, studentId } = req.query;
      
      let attendance;
      if (date) {
        attendance = await storage.getAttendanceByDate(date as string);
      } else if (className) {
        attendance = await storage.getAttendanceByClass(className as string);
      } else if (studentId) {
        attendance = await storage.getAttendanceByStudent(parseInt(studentId as string));
      } else {
        attendance = await storage.getAttendance();
      }
      
      res.json(attendance);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch attendance" });
    }
  });

  app.post("/api/attendance", async (req, res) => {
    try {
      const validatedData = insertAttendanceSchema.parse(req.body);
      const attendance = await storage.createAttendance(validatedData);
      res.status(201).json(attendance);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create attendance record" });
    }
  });

  app.put("/api/attendance/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validatedData = insertAttendanceSchema.partial().parse(req.body);
      const attendance = await storage.updateAttendance(id, validatedData);
      
      if (!attendance) {
        return res.status(404).json({ error: "Attendance record not found" });
      }
      
      res.json(attendance);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update attendance record" });
    }
  });

  app.delete("/api/attendance/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteAttendance(id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Attendance record not found" });
      }
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete attendance record" });
    }
  });

  // Classes routes
  app.get("/api/classes", async (req, res) => {
    try {
      const classes = await storage.getClasses();
      res.json(classes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch classes" });
    }
  });

  app.get("/api/classes/:name", async (req, res) => {
    try {
      const name = req.params.name;
      const classData = await storage.getClass(name);
      
      if (!classData) {
        return res.status(404).json({ error: "Class not found" });
      }
      
      res.json(classData);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch class" });
    }
  });

  app.post("/api/classes", async (req, res) => {
    try {
      const validatedData = insertClassSchema.parse(req.body);
      const classData = await storage.createClass(validatedData);
      res.status(201).json(classData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create class" });
    }
  });

  app.put("/api/classes/:name", async (req, res) => {
    try {
      const name = req.params.name;
      const validatedData = insertClassSchema.partial().parse(req.body);
      const classData = await storage.updateClass(name, validatedData);
      
      if (!classData) {
        return res.status(404).json({ error: "Class not found" });
      }
      
      res.json(classData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update class" });
    }
  });

  app.delete("/api/classes/:name", async (req, res) => {
    try {
      const name = req.params.name;
      const deleted = await storage.deleteClass(name);
      
      if (!deleted) {
        return res.status(404).json({ error: "Class not found" });
      }
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete class" });
    }
  });

  // School info routes
  app.get("/api/school-info", async (req, res) => {
    try {
      const schoolInfo = await storage.getSchoolInfo();
      
      if (!schoolInfo) {
        return res.status(404).json({ error: "School information not found" });
      }
      
      res.json(schoolInfo);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch school information" });
    }
  });

  app.post("/api/school-info", async (req, res) => {
    try {
      const validatedData = insertSchoolInfoSchema.parse(req.body);
      const schoolInfo = await storage.createSchoolInfo(validatedData);
      res.status(201).json(schoolInfo);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create school information" });
    }
  });

  app.put("/api/school-info/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validatedData = insertSchoolInfoSchema.partial().parse(req.body);
      const schoolInfo = await storage.updateSchoolInfo(id, validatedData);
      
      if (!schoolInfo) {
        return res.status(404).json({ error: "School information not found" });
      }
      
      res.json(schoolInfo);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update school information" });
    }
  });

  // Statistics endpoints
  app.get("/api/statistics/attendance", async (req, res) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const todayAttendance = await storage.getAttendanceByDate(today);
      
      const present = todayAttendance.filter(a => a.status === 'present').length;
      const absent = todayAttendance.filter(a => a.status === 'absent').length;
      const late = todayAttendance.filter(a => a.status === 'late').length;
      const total = present + absent + late;
      
      const stats = {
        present,
        absent,
        late,
        total,
        presentPercentage: total > 0 ? Math.round((present / total) * 100) : 0,
        absentPercentage: total > 0 ? Math.round((absent / total) * 100) : 0,
        latePercentage: total > 0 ? Math.round((late / total) * 100) : 0
      };
      
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch attendance statistics" });
    }
  });

  app.get("/api/statistics/overview", async (req, res) => {
    try {
      const students = await storage.getStudents();
      const classes = await storage.getClasses();
      const schoolInfo = await storage.getSchoolInfo();
      
      const today = new Date().toISOString().split('T')[0];
      const todayAttendance = await storage.getAttendanceByDate(today);
      const present = todayAttendance.filter(a => a.status === 'present').length;
      const total = todayAttendance.length;
      
      const stats = {
        totalStudents: students.length,
        totalClasses: classes.length,
        totalTeachers: schoolInfo?.totalTeachers || 0,
        todayAttendance: total > 0 ? Math.round((present / total) * 100) : 0,
        presentToday: present,
        absentToday: todayAttendance.filter(a => a.status === 'absent').length,
        lateToday: todayAttendance.filter(a => a.status === 'late').length
      };
      
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch overview statistics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
