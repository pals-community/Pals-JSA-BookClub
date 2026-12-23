export const MUSIC_URL = '/bg_music.mp3'
export const SPECTER_MUSIC_URL = '/bg_music_specter.mp3'
export const SPECTER_START = new Date(2026, 11, 22)
export const SPECTER_END = new Date(2026, 11, 28)
export const MAX_VOLUME = 0.8
export const REVEAL_SECONDS = 6
export const DIM_DELAY_SECONDS = REVEAL_SECONDS / 2
export const DIM_SECONDS = 1.8
export const SHELF_LAG_SECONDS = 0.2
export const SHELF_DELAY_SECONDS = DIM_DELAY_SECONDS + SHELF_LAG_SECONDS
export const SHELF_FADE_SECONDS = 0.8
export const LAMP_STEP_SECONDS = 0.15
export const LAMP_FADE_SECONDS = 0.25
export const SHELF_COLUMNS = 4
export const LAMP_LAST_ORDER = SHELF_COLUMNS * 2 - 1
export const TITLE_PLATE_COUNT = 11
export const PARADE_PORTRAIT_PX = 80
export const PARADE_COLUMN_GAP_PX = 40
export const PARADE_STRIP_GAP_PX = 24
export const PARADE_SPEED_PX_PER_SECOND = 30
export const PARADE_COLUMN_COPIES = 4
export const PARADE_STRIP_COPIES = 2
export const NAME_MAX_LENGTH = 16
export const CLUB_CODE_MAX_LENGTH = 100
export const VOTES_VIEWER_KEYS = ['amin perez', 'haydens hideout']
export const PICK_WEEKS_AHEAD = 8
export const MEMBER_STORAGE_KEY = 'jsa-bookclub:member'
export const VOLUME_STORAGE_KEY = 'jsa-bookclub:volume'
export const SCORE_STEP = 0.5
export const MAX_SCORE = 5
export const SCORES = Array.from(
    { length: MAX_SCORE / SCORE_STEP },
    (
        _,
        i,
    ) => (i + 1) * SCORE_STEP,
)
export const REQUEST_TIMEOUT_MS = 10_000
export const SWIPE_PIXELS = 50
