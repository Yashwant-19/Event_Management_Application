import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import dbConnect from "@/lib/dbConnect";
import User from "@/models/user";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    // 🔹 Runs on every Google login
    async signIn({ user }) {
      await dbConnect();

      const email = user.email;
      if (!email) return false;

      // 🔐 ROLE DECISION LOGIC (EDIT THESE EMAILS)
     let role = "authority";

if (email === "yyashu181@gmail.com") {
  role = "club_admin";
} else if (email === "yeshwanth1907@gmail.com") {
  role = "verifier";
}


      // 🔹 Check if user already exists
      const existingUser = await User.findOne({ email });

      if (!existingUser) {
        // 🆕 First-time login → create user
        await User.create({
          name: user.name,
          email,
          image: user.image,
          role,
        });
      }

      return true;
    },

    // 🔹 Attach role to JWT
    async jwt({ token }) {
      await dbConnect();
      const dbUser = await User.findOne({ email: token.email });

      if (dbUser) {
        token.role = dbUser.role;
      }

      return token;
    },

    // 🔹 Expose role to frontend
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string;
      }
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};

export default NextAuth(authOptions);
