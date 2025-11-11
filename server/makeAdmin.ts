import { db } from "./db";
import { users } from "@shared/schema";
import { eq } from "drizzle-orm";

async function makeAdmin(email: string) {
  console.log(`Making user ${email} an admin...`);
  
  try {
    const allUsers = await db.select().from(users);
    console.log(`Found ${allUsers.length} users in database`);
    
    const userToUpdate = allUsers.find(u => u.email === email);
    
    if (!userToUpdate) {
      console.log("Available users:");
      allUsers.forEach(u => console.log(`  - ${u.email} (ID: ${u.id})`));
      throw new Error(`User with email ${email} not found`);
    }

    const [updatedUser] = await db
      .update(users)
      .set({ isAdmin: true })
      .where(eq(users.id, userToUpdate.id))
      .returning();

    console.log(`Successfully made ${updatedUser.email} an admin!`);
  } catch (error) {
    console.error("Error making user admin:", error);
    throw error;
  }
}

const email = process.argv[2];

if (!email) {
  console.error("Usage: npx tsx server/makeAdmin.ts <email>");
  console.log("\nTo make yourself an admin:");
  console.log("1. First log in to the app at least once");
  console.log("2. Then run: npx tsx server/makeAdmin.ts your@email.com");
  process.exit(1);
}

makeAdmin(email)
  .then(() => {
    console.log("\nDone! You can now access the admin panel at /admin");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Failed:", error);
    process.exit(1);
  });
