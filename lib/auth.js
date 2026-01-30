import GoogleProvider from "next-auth/providers/google";
import dbConnect from "./dbConnect";
import Event from "@/models/Event"; // adjust if needed

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  session: {
    strategy: "jwt",
  },

 callbacks: {
  async signIn({ user }) {
    // create user in DB if not exists
    await dbConnect();
    const existingUser = await User.findOne({ email: user.email });

    if (!existingUser) {
      await User.create({
        name: user.name,
        email: user.email,
        role: "club_admin" // default
      });
    }
    return true;
  },

  async session({ session }) {
    await dbConnect();
    const dbUser = await User.findOne({ email: session.user.email });
    session.user.role = dbUser.role;
    return session;
  }
}
};
