import connectDB from "@/utils/mongodb";
import PM from "@/models/PM";
import bcrypt from "bcryptjs";

export async function POST(request) {
  await connectDB();

  try {
    const { name, email, password } = await request.json();

    // Vérifier si un PM existe déjà
    const pmExists = await PM.findOne({});
    if (pmExists) {
      return new Response(
        JSON.stringify({ error: "Un PM existe déjà. Vous ne pouvez pas en créer un autre." }),
        { status: 400 }
      );
    }

    // Vérifier si l'email existe déjà
    const emailExists = await PM.findOne({ email });
    if (emailExists) {
      return new Response(
        JSON.stringify({ error: "Cet email est déjà utilisé." }),
        { status: 400 }
      );
    }

    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(password, 12);

    // Création du PM
    await PM.create({
      name,
      email,
      password: hashedPassword,
    });

    return new Response(
      JSON.stringify({ message: "PM créé avec succès !" }),
      { status: 201 }
    );

  } catch (error) {
    console.error("ERROR REGISTER PM:", error);
    return new Response(
      JSON.stringify({ error: "Erreur serveur lors de l’inscription." }),
      { status: 500 }
    );
  }
}
