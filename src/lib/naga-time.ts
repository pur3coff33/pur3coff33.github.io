// What Jon is probably doing right now, from the time in Naga City.
// He works nights. vite.config.ts also writes WORK_START/WORK_END into the theme script in index.html.

export const WORK_START = 21
export const WORK_END = 5
/** He's usually up again by this hour */
const WAKE = 13

export type Phase = 'working' | 'offline' | 'up'

export interface NagaNow {
    /** Like "11:40 pm" */
    time: string
    hour: number
    phase: Phase
    /** What he's probably doing, like "Working, second cup" */
    status: string
    /** How full the mug is, 0 to 1 */
    level: number
}

export function nagaNow(date = new Date()): NagaNow {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Manila',
        hour: 'numeric',
        minute: '2-digit',
        hourCycle: 'h23',
    }).formatToParts(date)
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0)
    const minute = parts.find((p) => p.type === 'minute')?.value ?? '00'
    const time = `${hour % 12 || 12}:${minute} ${hour < 12 ? 'am' : 'pm'}`

    if (hour >= WORK_START || hour < WORK_END) {
        const late = hour < WORK_END
        return {
            time,
            hour,
            phase: 'working',
            status: late ? 'Working, third cup' : 'Working, second cup',
            level: late ? 0.45 : 0.75,
        }
    }
    if (hour < WAKE) {
        return {
            time,
            hour,
            phase: 'offline',
            status: 'Offline, replies tonight',
            level: 0.08,
        }
    }
    return { time, hour, phase: 'up', status: 'Up, first cup', level: 0.92 }
}
