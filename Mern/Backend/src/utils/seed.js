// optional demo data:  npm run seed
// creates admin@example.com / admin123, 60 students and 12 lecturers
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { Lecturer, Student, User } from "../schema/model.js";
import { DEPARTMENTS, LEVELS } from "../schema/studentSchema.js";

const first = ["Ada", "Tunde", "Ngozi", "Sam", "Zainab", "Ife", "Chidi", "Maryam", "Kola", "Bisi"];
const last = ["Okafor", "Bello", "Adeyemi", "Musa", "Eze", "Ibrahim", "Balogun", "Nwosu"];

await mongoose.connect(process.env.MONGO_URI);
await Promise.all([User.deleteMany(), Student.deleteMany(), Lecturer.deleteMany()]);

await User.create({
  name: "Admin",
  email: "admin@example.com",
  password: await bcrypt.hash("admin123", 10),
});

await Student.insertMany(
  Array.from({ length: 60 }, (_, i) => ({
    firstName: first[i % first.length],
    lastName: last[i % last.length],
    matricNo: `MAT/${1000 + i}`,
    email: `student${i}@example.com`,
    phone: `0800000${1000 + i}`,
    gender: i % 2 ? "Female" : "Male",
    department: DEPARTMENTS[i % DEPARTMENTS.length],
    level: LEVELS[i % LEVELS.length],
  })),
);

await Lecturer.insertMany(
  Array.from({ length: 12 }, (_, i) => ({
    title: ["Dr", "Prof", "Mr", "Mrs"][i % 4],
    name: `${first[i % first.length]} ${last[(i + 3) % last.length]}`,
    staffId: `STF/${200 + i}`,
    email: `lecturer${i}@example.com`,
    department: DEPARTMENTS[i % DEPARTMENTS.length],
  })),
);

console.log("Seeded. Login with admin@example.com / admin123");
await mongoose.disconnect();
