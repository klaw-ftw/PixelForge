import jwt from "jsonwebtoken";

export const genToken = async (user) => {
    try {
        const token = await jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
        return token;
    } catch (error) {
        console.log(error);

    }
}