import mongoose from "mongoose";
import bcrypt from "bcrypt";
import doctorModel from "./models/doctorModel.js";
import 'dotenv/config';

const addDoctors = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("DB Connected");

        const doctors = [
            {
                name: "Dr. Sarah Johnson",
                email: "sarah.johnson@example.com",
                password: "Doctor@123",
                speciality: "General Physician",
                degree: "MBBS",
                experience: "8 Years",
                about: "Dr. Sarah is a highly experienced general physician with expertise in preventive healthcare.",
                fees: 60,
                address: { line1: "456 Medical Plaza", line2: "New York, USA" },
                available: true
            },
            {
                name: "Dr. Michael Smith",
                email: "michael.smith@example.com",
                password: "Doctor@123",
                speciality: "Dermatologist",
                degree: "MD Dermatology",
                experience: "10 Years",
                about: "Dr. Michael specializes in skin disorders and cosmetic dermatology.",
                fees: 75,
                address: { line1: "789 Skin Care Center", line2: "Los Angeles, USA" },
                available: true
            },
            {
                name: "Dr. Emily Davis",
                email: "emily.davis@example.com",
                password: "Doctor@123",
                speciality: "Gynecologist",
                degree: "MD Gynecology",
                experience: "12 Years",
                about: "Dr. Emily provides comprehensive women's healthcare services.",
                fees: 80,
                address: { line1: "321 Women's Health", line2: "Chicago, USA" },
                available: true
            },
            {
                name: "Dr. Robert Wilson",
                email: "robert.wilson@example.com",
                password: "Doctor@123",
                speciality: "Neurologist",
                degree: "MD Neurology",
                experience: "15 Years",
                about: "Dr. Robert is an expert in neurological disorders and brain health.",
                fees: 90,
                address: { line1: "654 Neurology Institute", line2: "Boston, USA" },
                available: true
            },
            {
                name: "Dr. Lisa Anderson",
                email: "lisa.anderson@example.com",
                password: "Doctor@123",
                speciality: "Pediatricians",
                degree: "MD Pediatrics",
                experience: "7 Years",
                about: "Dr. Lisa specializes in child healthcare and pediatric medicine.",
                fees: 55,
                address: { line1: "987 Kids Care", line2: "Miami, USA" },
                available: true
            }
        ];

        for (let doctor of doctors) {
            const salt = await bcrypt.genSalt(10);
            doctor.password = await bcrypt.hash(doctor.password, salt);
            doctor.image = "https://via.placeholder.com/150";
            doctor.date = Date.now();

            const existingDoctor = await doctorModel.findOne({ email: doctor.email });

            if (existingDoctor) {
                await doctorModel.findByIdAndUpdate(existingDoctor._id, doctor);
                console.log(`Doctor updated: ${doctor.name}`);
            } else {
                const newDoctor = new doctorModel(doctor);
                await newDoctor.save();
                console.log(`Doctor created: ${doctor.name}`);
            }
        }

        console.log("All doctors processed successfully!");

    } catch (error) {
        console.error("Error:", error);
    } finally {
        mongoose.disconnect();
    }
};

addDoctors();
