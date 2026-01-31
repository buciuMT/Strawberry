import "dotenv/config";
import { APIError } from "better-auth/api";
import { auth } from "~/modules/auth/server";

async function main() {
  console.log("🌱 Seeding Better Auth...");

  const testUser = {
    email: "test@strawberry.dev",
    password: "parolaSecura123", // Better Auth o va hasha automat
    name: "Test User",
  };

  try {
    // Încercăm direct crearea.
    // Dacă userul există, Better Auth va arunca o eroare.
    const res = await auth.api.signUpEmail({
      body: {
        email: testUser.email,
        password: testUser.password,
        name: testUser.name,
      },
      asResponse: false,
    });

    console.log("✅ User creat cu succes:", res.user);
  } catch (error) {
    // Verificăm dacă eroarea este din cauză că userul există deja
    if (error instanceof APIError && error.status === 400) {
      console.log("⚠️  Userul există deja. Seeding complet (skipped).");
      process.exit(0);
    }

    // Dacă e altă eroare (ex: conexiune DB picată), o afișăm
    console.error("❌ Eroare critică la seeding:", error);
    process.exit(1);
  }
}

main();
