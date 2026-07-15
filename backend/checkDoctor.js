import mongoose from "mongoose";
import doctorModel from "./models/doctorModel.js";
import 'dotenv/config';

const checkDoctor = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("DB Connected");

        const doctor = await doctorModel.findOne({ email: "admin@example.com" });
        
        if (doctor) {
            console.log("Doctor found:", {
                name: doctor.name,
                email: doctor.email,
                id: doctor._id
            });
        } else {
            console.log("No doctor found with email: admin@example.com");
            const allDoctors = await doctorModel.find({});
            console.log("All doctors in DB:", allDoctors.length);
            if (allDoctors.length > 0) {
                console.log("First doctor:", {
                    name: allDoctors[0].name,
                    email: allDoctors[0].email
                });
            }
        }

    } catch (error) {
        console.error("Error:", error);
    } finally {
        mongoose.disconnect();
    }
};

checkDoctor();
