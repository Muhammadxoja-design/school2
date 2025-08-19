import { type Student, type InsertStudent, type Attendance, type InsertAttendance, type Class, type InsertClass, type SchoolInfo, type InsertSchoolInfo } from "@shared/schema";

export interface IStorage {
  // Students
  getStudents(): Promise<Student[]>;
  getStudent(id: number): Promise<Student | undefined>;
  createStudent(student: InsertStudent): Promise<Student>;
  updateStudent(id: number, student: Partial<InsertStudent>): Promise<Student | undefined>;
  deleteStudent(id: number): Promise<boolean>;
  searchStudents(query: string): Promise<Student[]>;
  getStudentsByClass(className: string): Promise<Student[]>;

  // Attendance
  getAttendance(): Promise<Attendance[]>;
  getAttendanceByDate(date: string): Promise<Attendance[]>;
  getAttendanceByClass(className: string): Promise<Attendance[]>;
  getAttendanceByStudent(studentId: number): Promise<Attendance[]>;
  createAttendance(attendance: InsertAttendance): Promise<Attendance>;
  updateAttendance(id: number, attendance: Partial<InsertAttendance>): Promise<Attendance | undefined>;
  deleteAttendance(id: number): Promise<boolean>;

  // Classes
  getClasses(): Promise<Class[]>;
  getClass(name: string): Promise<Class | undefined>;
  createClass(classData: InsertClass): Promise<Class>;
  updateClass(name: string, classData: Partial<InsertClass>): Promise<Class | undefined>;
  deleteClass(name: string): Promise<boolean>;

  // School Info
  getSchoolInfo(): Promise<SchoolInfo | undefined>;
  createSchoolInfo(schoolInfo: InsertSchoolInfo): Promise<SchoolInfo>;
  updateSchoolInfo(id: number, schoolInfo: Partial<InsertSchoolInfo>): Promise<SchoolInfo | undefined>;
}

export class MemStorage implements IStorage {
  private students: Map<number, Student>;
  private attendance: Map<number, Attendance>;
  private classes: Map<string, Class>;
  private schoolInfo: SchoolInfo | undefined;
  private studentIdCounter: number;
  private attendanceIdCounter: number;
  private classIdCounter: number;

  constructor() {
    this.students = new Map();
    this.attendance = new Map();
    this.classes = new Map();
    this.schoolInfo = undefined;
    this.studentIdCounter = 12350311;
    this.attendanceIdCounter = 1;
    this.classIdCounter = 1;

    // Initialize with sample data from SQL file
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample students from the SQL file
    const sampleStudents: Student[] = [
      {
        id: 12350311,
        fullName: 'GULOMOVA XURMIDA ULUGBEK QIZI',
        birthDate: '2011-08-21',
        gender: 'Женский',
        nationality: 'Узбек',
        citizenship: 'УЗБЕКИСТАН',
        pinfl: '62108110005044',
        documentType: 'Свидетельство о рождении',
        documentSeries: 'ww',
        documentNumber: '737202',
        issuedBy: 'ЗАГС',
        organization: '1-sonli umumiy o\'rta ta\'lim maktabi',
        inn: '300454581',
        region: 'Ферганская',
        district: 'Алтыарыкский',
        class: '7-J',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 12349654,
        fullName: 'KODIRALIYEV YUSUF XOLMATJONOVICH',
        birthDate: '2017-07-27',
        gender: 'Мужской',
        nationality: 'Узбек',
        citizenship: 'УЗБЕКИСТАН',
        pinfl: '52707176900114',
        documentType: 'Свидетельство о рождении',
        documentSeries: 'ww',
        documentNumber: '5796527',
        issuedBy: 'ЗАГС',
        organization: '1-sonli umumiy o\'rta ta\'lim maktabi',
        inn: '300454581',
        region: 'Ферганская',
        district: 'Алтыарыкский',
        class: '2-E',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 12342880,
        fullName: 'ХОМИДОВ ИСЛОМЖОН ЯҚУБЖОН ЎҒЛИ',
        birthDate: '2011-02-01',
        gender: 'Мужской',
        nationality: 'Узбек',
        citizenship: 'УЗБЕКИСТАН',
        pinfl: '50102116890016',
        documentType: 'Свидетельство о рождении',
        documentSeries: 'I-FR',
        documentNumber: '0530445',
        issuedBy: 'ЗАГС',
        organization: '1-sonli umumiy o\'rta ta\'lim maktabi',
        inn: '300454581',
        region: 'Ферганская',
        district: 'Алтыарыкский',
        class: '8-I',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 12312573,
        fullName: 'XAMIDOVA DONOXONBEGIM YAKUBJON QIZI',
        birthDate: '2015-03-14',
        gender: 'Женский',
        nationality: 'Узбек',
        citizenship: 'УЗБЕКИСТАН',
        pinfl: '61403156890010',
        documentType: 'Свидетельство о рождении',
        documentSeries: 'I-FR',
        documentNumber: '0864213',
        issuedBy: 'ЗАГС',
        organization: '1-sonli umumiy o\'rta ta\'lim maktabi',
        inn: '300454581',
        region: 'Ферганская',
        district: 'Алтыарыкский',
        class: '4-I',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 12276591,
        fullName: 'Ishanov Mukhammadisuf Nurudinovich',
        birthDate: '2017-10-19',
        gender: 'Мужской',
        nationality: 'Узбек',
        citizenship: 'КЫРГЫЗСТАН',
        pinfl: '21910201750897',
        documentType: 'Свидетельство о рождении',
        documentSeries: 'KR-X',
        documentNumber: '5003992',
        issuedBy: null,
        organization: '1-sonli umumiy o\'rta ta\'lim maktabi',
        inn: '300454581',
        region: 'Ферганская',
        district: 'Алтыарыкский',
        class: '2-E',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    sampleStudents.forEach(student => {
      this.students.set(student.id, student);
    });

    // Sample classes
    const sampleClasses: Class[] = [
      { id: 1, name: '2-E', teacher: 'Abdullayeva S.', studentCount: 24, averageGrade: '4.1', createdAt: new Date(), updatedAt: new Date() },
      { id: 2, name: '4-I', teacher: 'Karimova M.', studentCount: 26, averageGrade: '4.2', createdAt: new Date(), updatedAt: new Date() },
      { id: 3, name: '7-J', teacher: 'Nematov J.', studentCount: 28, averageGrade: '4.3', createdAt: new Date(), updatedAt: new Date() },
      { id: 4, name: '8-I', teacher: 'Rustamov A.', studentCount: 30, averageGrade: '4.5', createdAt: new Date(), updatedAt: new Date() }
    ];

    sampleClasses.forEach(classData => {
      this.classes.set(classData.name, classData);
    });

    // Sample attendance
    const today = new Date().toISOString().split('T')[0];
    const sampleAttendance: Attendance[] = [
      { id: 1, studentId: 12350311, studentName: 'GULOMOVA XURMIDA', class: '7-J', date: today, status: 'present', time: '08:00', createdAt: new Date(), updatedAt: new Date() },
      { id: 2, studentId: 12349654, studentName: 'KODIRALIYEV YUSUF', class: '2-E', date: today, status: 'present', time: '08:15', createdAt: new Date(), updatedAt: new Date() },
      { id: 3, studentId: 12342880, studentName: 'ХОМИДОВ ИСЛОМЖОН', class: '8-I', date: today, status: 'absent', time: null, createdAt: new Date(), updatedAt: new Date() },
      { id: 4, studentId: 12312573, studentName: 'XAMIDOVA DONOXONBEGIM', class: '4-I', date: today, status: 'late', time: '08:45', createdAt: new Date(), updatedAt: new Date() },
      { id: 5, studentId: 12276591, studentName: 'Ishanov Mukhammadisuf', class: '2-E', date: today, status: 'present', time: '08:10', createdAt: new Date(), updatedAt: new Date() }
    ];

    sampleAttendance.forEach(record => {
      this.attendance.set(record.id, record);
    });

    // School info
    this.schoolInfo = {
      id: 1,
      name: '1-sonli umumiy o\'rta ta\'lim maktabi',
      established: 1970,
      address: 'Ферганская область, Алтыарыкский район, O\'zbekiston, 150100',
      phone: '+998 (73) 123-45-67',
      email: 'info@school1.uz',
      website: 'www.school1-altiarik.uz',
      directorName: 'Karimov Anvar Sharipovich',
      totalStudents: 2954,
      totalTeachers: 145,
      totalClasses: 72,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  // Students methods
  async getStudents(): Promise<Student[]> {
    return Array.from(this.students.values());
  }

  async getStudent(id: number): Promise<Student | undefined> {
    return this.students.get(id);
  }

  async createStudent(student: InsertStudent): Promise<Student> {
    const id = this.studentIdCounter++;
    const newStudent: Student = {
      ...student,
      id,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.students.set(id, newStudent);
    return newStudent;
  }

  async updateStudent(id: number, student: Partial<InsertStudent>): Promise<Student | undefined> {
    const existing = this.students.get(id);
    if (!existing) return undefined;

    const updated: Student = {
      ...existing,
      ...student,
      updatedAt: new Date()
    };
    this.students.set(id, updated);
    return updated;
  }

  async deleteStudent(id: number): Promise<boolean> {
    return this.students.delete(id);
  }

  async searchStudents(query: string): Promise<Student[]> {
    const students = Array.from(this.students.values());
    return students.filter(student => 
      student.fullName.toLowerCase().includes(query.toLowerCase()) ||
      student.pinfl.includes(query) ||
      student.class.toLowerCase().includes(query.toLowerCase())
    );
  }

  async getStudentsByClass(className: string): Promise<Student[]> {
    const students = Array.from(this.students.values());
    return students.filter(student => student.class === className);
  }

  // Attendance methods
  async getAttendance(): Promise<Attendance[]> {
    return Array.from(this.attendance.values());
  }

  async getAttendanceByDate(date: string): Promise<Attendance[]> {
    const attendance = Array.from(this.attendance.values());
    return attendance.filter(record => record.date === date);
  }

  async getAttendanceByClass(className: string): Promise<Attendance[]> {
    const attendance = Array.from(this.attendance.values());
    return attendance.filter(record => record.class === className);
  }

  async getAttendanceByStudent(studentId: number): Promise<Attendance[]> {
    const attendance = Array.from(this.attendance.values());
    return attendance.filter(record => record.studentId === studentId);
  }

  async createAttendance(attendance: InsertAttendance): Promise<Attendance> {
    const id = this.attendanceIdCounter++;
    const newAttendance: Attendance = {
      ...attendance,
      id,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.attendance.set(id, newAttendance);
    return newAttendance;
  }

  async updateAttendance(id: number, attendance: Partial<InsertAttendance>): Promise<Attendance | undefined> {
    const existing = this.attendance.get(id);
    if (!existing) return undefined;

    const updated: Attendance = {
      ...existing,
      ...attendance,
      updatedAt: new Date()
    };
    this.attendance.set(id, updated);
    return updated;
  }

  async deleteAttendance(id: number): Promise<boolean> {
    return this.attendance.delete(id);
  }

  // Classes methods
  async getClasses(): Promise<Class[]> {
    return Array.from(this.classes.values());
  }

  async getClass(name: string): Promise<Class | undefined> {
    return this.classes.get(name);
  }

  async createClass(classData: InsertClass): Promise<Class> {
    const id = this.classIdCounter++;
    const newClass: Class = {
      ...classData,
      id,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.classes.set(classData.name, newClass);
    return newClass;
  }

  async updateClass(name: string, classData: Partial<InsertClass>): Promise<Class | undefined> {
    const existing = this.classes.get(name);
    if (!existing) return undefined;

    const updated: Class = {
      ...existing,
      ...classData,
      updatedAt: new Date()
    };
    this.classes.set(name, updated);
    return updated;
  }

  async deleteClass(name: string): Promise<boolean> {
    return this.classes.delete(name);
  }

  // School Info methods
  async getSchoolInfo(): Promise<SchoolInfo | undefined> {
    return this.schoolInfo;
  }

  async createSchoolInfo(schoolInfo: InsertSchoolInfo): Promise<SchoolInfo> {
    const newSchoolInfo: SchoolInfo = {
      ...schoolInfo,
      id: 1,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.schoolInfo = newSchoolInfo;
    return newSchoolInfo;
  }

  async updateSchoolInfo(id: number, schoolInfo: Partial<InsertSchoolInfo>): Promise<SchoolInfo | undefined> {
    if (!this.schoolInfo || this.schoolInfo.id !== id) return undefined;

    this.schoolInfo = {
      ...this.schoolInfo,
      ...schoolInfo,
      updatedAt: new Date()
    };
    return this.schoolInfo;
  }
}

export const storage = new MemStorage();
