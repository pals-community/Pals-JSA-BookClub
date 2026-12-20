import { SPECTER_END, SPECTER_START } from '../constants'

export function createSpecterMode(
    now = new Date(),
    search = location.search,
) {
    const preview = new URLSearchParams(search).get('specter') === '1'
    const active = preview || (now >= SPECTER_START && now < SPECTER_END)
    const themed = (
        normal: string,
        specter: string,
    ) => (active ? specter : normal)
    return { active, themed }
}
