import type { IUltraCompStateStateful } from 'ultra-light-js'
import type { ShelfState } from '../components/shelf/shelf-state'
import type { Comic, Member, Rating, ScheduledPicks, Signal, Subscribe, Vote } from './types'

export type ShelfStatus = 'loading' | 'ready' | 'unavailable'

export interface ShelfSignals {
    status: Signal<ShelfStatus>
    member: Signal<Member | null>
    ratings: Signal<
        Record<
            string,
            Rating
        >
    >
    saving: Signal<
        Record<
            Comic['id'],
            number
        >
    >
    errors: Signal<
        Record<
            Comic['id'],
            string
        >
    >
    picks: Signal<Comic['id'][]>
    showAll: Signal<boolean>
    picking: Signal<boolean>
    rearranged: Signal<boolean>
}

export type ShelfCells = {
    [K in keyof ShelfSignals]: IUltraCompStateStateful<ReturnType<ShelfSignals[K]['get']>>
} & {
    request: IUltraCompStateStateful<DialogRequest | null>
    viewing: IUltraCompStateStateful<Comic | null>
}

export interface LocalStorageCells {
    volume: IUltraCompStateStateful<number>
}

export interface Marcher {
    name: string
    file: string
}

export interface ParadeLaneProps {
    marchers: Marcher[]
    direction: 'up' | 'down' | 'left'
    stopped: Signal<boolean>
}

export interface ActivePortrait {
    $portrait: HTMLElement
    name: string
}

export interface ParadePortraitProps {
    marcher: Marcher
    repeat: boolean
    active: Signal<ActivePortrait | null> & { set: (value: ActivePortrait | null) => void }
    keyboard: { current: ActivePortrait | null }
    onReveal: ($portrait: HTMLElement) => void
}

export interface ComicCardProps {
    comic: Comic
    position: number
    place: () => number | null
    placeSources: Subscribe[]
    shelf: ShelfSignals
    onRate: (score: number) => void
    onShowVotes: () => void
}

export interface StarRatingProps {
    label: string
    subscribe: Subscribe[]
    value: () => number | null
    disabled: () => boolean
    onRate: (score: number) => void
}

export interface StarButtonProps extends Pick<
    StarRatingProps,
    | 'label'
    | 'subscribe'
    | 'value'
    | 'disabled'
> {
    score: number
    onRate: () => void
    onPreview: () => void
    onKeydown: (event: KeyboardEvent) => void
}

export interface MemberFormProps {
    classes: {
        form: string
        field: string
        error: string
    }
    initial: (Member & { error?: string }) | null
    autoFocus?: 'name' | 'code'
    header?: Node[]
    footer: Node[]
    busy: Signal<boolean>
    onBusyChange: (busy: boolean) => void
    onSubmit: (member: Member) => Promise<void>
}

export interface IntroGateProps {
    entered: Signal<boolean>
    member: Member | null
    enterLabel: string
    onEnter: (member: Member) => Promise<void>
}

export interface PendingRating {
    comic: Comic
    score: number
}

export interface DialogRequest {
    name: string
    code: string
    error: string
    pending: PendingRating | null
}

export interface RatingDialogProps {
    request: Signal<DialogRequest | null>
    onSubmit: (
        member: Member,
        pending: PendingRating | null,
    ) => Promise<void>
    onClose: () => void
}

export type RatingFormProps = Pick<
    RatingDialogProps,
    | 'onSubmit'
    | 'onClose'
> &
    DialogRequest & {
        busy: Signal<boolean>
        onBusyChange: (busy: boolean) => void
    }

export interface VotesDialogProps {
    viewing: Signal<Comic | null>
    load: (comic: Comic) => Promise<Vote[]>
    onClose: () => void
}

export interface ShowAllToggleProps {
    picks: Signal<Comic['id'][]>
    showAll: Signal<boolean>
    onToggle: () => void
}

export interface PickButtonProps {
    member: Signal<Member | null>
    onOpen: () => void
    onHideFocused: () => void
}

export interface PicksDialogProps {
    picking: Signal<boolean>
    load: () => Promise<ScheduledPicks>
    onSave: (
        week: string,
        comics: Comic['id'][],
    ) => Promise<void>
    onClose: () => void
}

export interface JsaRecapProps {
    open: Signal<boolean>
    onClose: () => void
}

export interface RecapStageProps {
    step: () => number
    subscribeStep: (fn: (value: number) => void) => () => void
    onAdvance: () => void
}

export interface ShelfProps {
    shelf: ShelfState
    $title: HTMLElement
}

export interface ScoreLineProps {
    className: string
    subscriber: Subscribe[]
    paintLine: ($line: HTMLElement) => void
}

export type WhoVotedButtonProps = Pick<
    ComicCardProps,
    | 'comic'
    | 'shelf'
    | 'onShowVotes'
> & {
    onHideFocused: () => void
}

export interface FieldProps {
    className: string
    label: string
    $input: HTMLInputElement
}

export interface MuteButtonProps {
    muted: Signal<boolean> & { set: (value: boolean) => void }
}
