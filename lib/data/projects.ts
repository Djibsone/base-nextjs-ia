import { unstable_cache } from 'next/cache'

export type Project = {
    id: number
    name: string
    status: 'active' | 'completed' | 'paused'
    updatedAt: string
}

const mockProjects: Project[] = [
    { id: 1, name: 'Site e-commerce', status: 'active', updatedAt: '2025-01-01' },
    { id: 2, name: 'App mobile', status: 'paused', updatedAt: '2025-01-02' },
    { id: 3, name: 'Dashboard', status: 'completed', updatedAt: '2025-01-03' },
]

// Liste complète — tag 'projects' pour invalidation globale
export const getCachedProjects = unstable_cache(
    async (): Promise<Project[]> => {
        await new Promise((resolve) => setTimeout(resolve, 500))
        return mockProjects
    },
    ['all-projects'],
    {
        tags: ['projects'],
        revalidate: 3600,
    }
)

// Projet unique — on crée le cache dynamiquement selon l'id
// unstable_cache est appelé à l'intérieur de la fonction
// pour que chaque id ait sa propre clé de cache
export async function getCachedProject(id: number): Promise<Project | undefined> {
    // On crée une fonction cachée spécifique à cet id
    const getCached = unstable_cache(
        async (): Promise<Project | undefined> => {
            await new Promise((resolve) => setTimeout(resolve, 300))
            return mockProjects.find((p) => p.id === id)
        },
        [`project-${id}`],          // clé unique par projet
        {
            tags: ['projects', `project-${id}`], // ← deux tags :
            // 'projects' → invalidé quand toute la liste change
            // `project-${id}` → invalidé quand CE projet précis change
            revalidate: 3600,
        }
    )

    return getCached()
}

// Compteur temps réel — jamais mis en cache
export async function getLiveProjectCount(): Promise<number> {
    // no-store simulé — en production ce serait un fetch avec cache: 'no-store'
    await new Promise((resolve) => setTimeout(resolve, 100))
    return mockProjects.length
}

// Stats live complètes pour le dashboard
export async function getLiveStats() {
    await new Promise((resolve) => setTimeout(resolve, 200))
    return {
        total: mockProjects.length,
        active: mockProjects.filter((p) => p.status === 'active').length,
        lastUpdated: new Date().toISOString(),
    }
}