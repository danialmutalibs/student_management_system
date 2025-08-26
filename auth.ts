import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  // Define your secret for encrypting tokens & sessions
  secret: process.env.NEXTAUTH_SECRET,

  // Define authentication providers (credentials, Google, GitHub, etc.)
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "you@example.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Your login logic here (e.g. check against DB)
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Replace with your actual user lookup and password check
        if (
          credentials.email === "test@example.com" &&
          credentials.password === "password123"
        ) {
          return { id: "1", name: "Test User", email: "test@example.com" };
        }

        return null; // Return null if login fails
      }
    })
  ],

  // Optional callbacks to control session and JWT behavior
  callbacks: {
    async session({ session, token }) {
      // Include user id on the session object
      if (token) {
        session.user.id = token.sub;
      }
      return session;
    }
  },

  // Add any other NextAuth options here
};

export default NextAuth(authOptions);
