import mongoose, { connection } from "mongoose";
import colors from "colors";

export const connectDB = async () => {
    try{
        const url = process.env.MONGO_URI;
        await mongoose.connect(url)
        console.log(colors.blue("MongoDB connected"));
    }catch (error) {
        console.log(colors.red(`Databse error: ${error.message}`));
        process.exit(1);
    }
}