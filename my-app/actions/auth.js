"use server";

import { mongodb } from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Create employee (admin only)
export const createEmployee = async (user) => {
  try {
    const existingUser = await mongodb
      .collection("users")
      .findOne({ email: user.email });
    if (existingUser) {
      return { success: false, message: "User already exists" };
    }

    console.log("user",user);

    const hashedPassword = await bcrypt.hash(user.password, 10);

    await mongodb.collection("users").insertOne({
      firstname: user.firstname,
      lastname: user.lastname,
      phone: user.phone,
      address: user.address,
      nic: nic,
      dob: dob,
      email: user.email,
      password: hashedPassword,
      role: "employee",
      blocked: false,
      createdAt: new Date(),
    });

    return { success: true, message: "Employee account created successfully" };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// Login (admin + employee)
export const loginUser = async (email, password) => {
  try {
    const user = await mongodb.collection("users").findOne({ email });
    if (!user) return { success: false, message: "User not found" };

    if (user.blocked) return { success: false, message: "Account is blocked" };

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return { success: false, message: "Invalid credentials" };

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return { success: true, token, role: user.role, blockStatus: user.blocked };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// Block / Unblock employee
export const toggleBlockEmployee = async (email, blockStatus) => {
  try {
    await mongodb
      .collection("users")
      .updateOne({ email }, { $set: { blocked: blockStatus } });
    return {
      success: true,
      message: blockStatus ? "Employee blocked" : "Employee unblocked",
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// Get all employees
export const getEmployees = async () => {
  try {
    const employees = await mongodb
      .collection("users")
      .find({ role: "employee" })
      .project({ password: 0 }) // hide password
      .toArray();
    return { success: true, data: employees };
  } catch (error) {
    return { success: false, message: error.message };
  }
};
