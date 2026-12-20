import type { Vote } from '../../types/types'
import { sanitizeName } from '../../utils/rating-rules'

export function VoteRow({
    member,
    score,
}: Vote) {
    return (
        <li>
            <span>{`@${sanitizeName(member)}`}</span>
            <strong>{Number(score)}</strong>
        </li>
    )
}
