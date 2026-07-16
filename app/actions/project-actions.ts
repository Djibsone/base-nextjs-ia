'use server'

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export type ActionState = {
    success: boolean
    message: string
    errors?: {
        name?: string
        description?: string
    }
}

export async function createProject(
    prevState: ActionState,
    formData: FormData  // ← minuscule
): Promise<ActionState> {
    const name = formData.get("name") as string
    const description = formData.get("description") as string

    // Validation — retourne tôt en cas d'erreur
    if (!name || name.trim().length < 3) {
        return {
            success: false,
            message: "Formulaire invalide",
            errors: { name: "Le nom doit contenir au moins 3 caractères." },
        }
    }

    if (!description || description.trim() === "") {
        return {
            success: false,
            message: "Formulaire invalide",
            errors: { description: "La description est obligatoire." },
        }
    }

    // Simulation d'une écriture en base
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // ✅ revalidatePath AVANT redirect — pas de return après
    revalidatePath("/projects")
    redirect("/projects")
    // redirect lance une exception interne → le code s'arrête ici
}

export async function deleteProject(id: number): Promise<ActionState> {
    // Validation — id doit être un nombre positif
    if (!id || id <= 0) {
        return {
            success: false,
            message: "Identifiant invalide",
            errors: {},
        }
    }

    // Simulation d'une suppression en base
    await new Promise((resolve) => setTimeout(resolve, 1000))

    revalidatePath("/projects")
    redirect("/projects")
}