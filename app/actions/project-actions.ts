'use server'

import { revalidateTag } from "next/cache"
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
    formData: FormData
): Promise<ActionState> {
    const name = formData.get("name") as string
    const description = formData.get("description") as string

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

    await new Promise((resolve) => setTimeout(resolve, 1000))

    // ✅ revalidateTag suffit — il invalide toutes les pages avec ce tag
    // revalidatePath en plus est redondant quand tu utilises revalidateTag
    revalidateTag("projects", "default")
    redirect("/projects")
}

export async function deleteProject(id: number): Promise<ActionState> {
    if (!id || id <= 0) {
        return {
            success: false,
            message: "Identifiant invalide",
            errors: {},
        }
    }

    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Invalide le projet précis ET la liste complète
    revalidateTag(`project-${id}`, 'default')
    revalidateTag("projects", "default")
    redirect("/projects")
}