import bcrypt from "bcrypt";
import mongoose from "mongoose";
import doctorModel from "./models/doctorModel.js";
import 'dotenv/config';

const testPassword = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("DB Connected");

        const doctor = await doctorModel.findOne({ email: "admin@example.com" });
        
        if (!doctor) {
            console.log("Doctor not found");
            return;
        }

        console.log("Doctor found:", doctor.email);
        console.log("Stored hash:", doctor.password.substring(0, 20) + "...");
        
        const testPassword = "Admin@123";
        const isMatch = await bcrypt.compare(testPassword, doctor.password);
        
        console.log("Password comparison result:", isMatch);
        console.log("Testing with correct password 'Admin@123':", isMatch);

    } catch (error) {
        console.error("Error:", error);
    } finally {
        mongoose.disconnect();
    }
};

testPassword();
