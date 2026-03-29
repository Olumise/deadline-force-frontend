'use client'

import { useEffect, useState } from 'react'

export interface Task {
  id: string
  title: string
  description: string
  deadline: Date
  status: 'pending' | 'in_progress' | 'completed'
  escalationLevel: 0 | 1 | 2 | 3
  assignedTo: { name: string; initials: string }
  assignedBy: { name: string; initials: string }
  createdAt: Date
  updatedAt: Date
}

type UrgencyTier = 'completed' | 'comfortable' | 'approaching' | 'overdue'

function getUrgencyTier(task: Task): UrgencyTier {
  if (task.status === 'completed') return 'completed'
  const msLeft = task.deadline.getTime() - Date.now()
  if (msLeft < 0) return 'overdue'
  if (msLeft < 3 * 60 * 60 * 1000) return 'approaching'
  return 'comfortable'
}

function formatCountdown(deadline: Date): { label: string; overdue: boolean } {
  const diff = deadline.getTime() - Date.now()
  const overdue = diff < 0
  const abs = Math.abs(diff)

  const totalSeconds = Math.floor(abs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  const parts: string[] = []
  if (days > 0) parts.push(`${days}d`)
  if (hours > 0 || days > 0) parts.push(`${hours}h`)
  parts.push(`${minutes}m`)
  if (days === 0) parts.push(`${String(seconds).padStart(2, '0')}s`)

  return {
    label: overdue ? `Overdue by ${parts.join(' ')}` : `Due in ${parts.join(' ')}`,
    overdue,
  }
}

function formatRelativeDate(date: Date): string {
  const diff = Date.now() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  return `${days}d ago`
}

// Only status/urgency colors are custom — everything else uses theme tokens
const URGENCY_STYLES: Record<UrgencyTier, {
  border: string
  timerColor: string
  badgeBg: string
  badgeText: string
  glow: string
}> = {
  completed: {
    border: 'border-l-[#22c55e]',
    timerColor: 'text-[#22c55e]',
    badgeBg: 'bg-[#22c55e]/10',
    badgeText: 'text-[#22c55e]',
    glow: '',
  },
  comfortable: {
    border: 'border-l-[#f59e0b]',
    timerColor: 'text-[#f59e0b]',
    badgeBg: 'bg-[#f59e0b]/10',
    badgeText: 'text-[#f59e0b]',
    glow: '',
  },
  approaching: {
    border: 'border-l-[#f97316]',
    timerColor: 'text-[#f97316]',
    badgeBg: 'bg-[#f97316]/10',
    badgeText: 'text-[#f97316]',
    glow: '',
  },
  overdue: {
    border: 'border-l-[#ef4444]',
    timerColor: 'text-[#ef4444]',
    badgeBg: 'bg-[#ef4444]/10',
    badgeText: 'text-[#ef4444]',
    glow: 'shadow-[0_0_0_1px_rgba(239,68,68,0.15),0_0_20px_rgba(239,68,68,0.08)]',
  },
}

const ESCALATION_COLORS = [
  'bg-muted',
  'bg-[#f59e0b]',
  'bg-[#f97316]',
  'bg-[#ef4444]',
]

const STATUS_LABELS: Record<Task['status'], string> = {
  pending: 'PENDING',
  in_progress: 'IN PROGRESS',
  completed: 'COMPLETED',
}

interface TaskCardProps {
  task: Task
  onClick?: (task: Task) => void
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const [countdown, setCountdown] = useState(() => formatCountdown(task.deadline))
  const [relativeDate, setRelativeDate] = useState(() => formatRelativeDate(task.updatedAt))

  useEffect(() => {
    if (task.status === 'completed') return
    const id = setInterval(() => {
      setCountdown(formatCountdown(task.deadline))
      setRelativeDate(formatRelativeDate(task.updatedAt))
    }, 1000)
    return () => clearInterval(id)
  }, [task.deadline, task.updatedAt, task.status])

  const urgency = getUrgencyTier(task)
  const styles = URGENCY_STYLES[urgency]
  const isOverdue = urgency === 'overdue'

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onClick?.(task)}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.(task)}
      className={[
        'group relative flex cursor-pointer select-none flex-col gap-0',
        'rounded-lg border border-border border-l-[5px]',
        'bg-card transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        styles.border,
        styles.glow,
        isOverdue ? 'animate-[overdue-pulse_3s_ease-in-out_infinite]' : '',
      ].join(' ')}
    >
      <div className="px-4 pt-4 pb-3">
        <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-card-foreground line-clamp-1">
          {task.title}
        </h3>
        <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground line-clamp-2">
          {task.description}
        </p>
      </div>

      <div className="mx-4 h-px bg-border" />

      <div className="px-4 py-3 flex flex-col gap-3">
        <div className="flex items-baseline gap-2">
          <span
            className={[
              'font-mono text-[13px] font-semibold tracking-widest uppercase',
              styles.timerColor,
              task.status !== 'completed' && isOverdue ? 'animate-[timer-flicker_2s_ease-in-out_infinite]' : '',
            ].join(' ')}
          >
            {task.status === 'completed' ? 'Completed' : countdown.label}
          </span>
          {isOverdue && (
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[#ef4444] animate-pulse" />
          )}
        </div>

        <div className="flex items-center gap-4">
          <AssigneeChip label="ASSIGNED To" person={task.assignedTo} />
          <span className="text-muted-foreground/40 text-[10px]">·</span>
          <AssigneeChip label="By" person={task.assignedBy} />
        </div>
      </div>

      <div className="mx-4 h-px bg-border" />

      {/* Escalation meter */}
      <div className="px-4 py-2.5 flex items-center gap-2">
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium ">
          Escalation
        </span>
        <div className="flex items-center gap-1">
          {[0, 1, 2].map((level) => {
            const filled = level <= task.escalationLevel - 1
            const isLastFilled = level === task.escalationLevel - 1
            return (
              <div
                key={level}
                className={[
                  'h-[6px] w-[18px] rounded-[2px] transition-all duration-300',
                  filled ? ESCALATION_COLORS[task.escalationLevel] : 'bg-muted',
                  filled && isLastFilled && task.escalationLevel === 3
                    ? 'shadow-[0_0_6px_rgba(239,68,68,0.6)]'
                    : '',
                ].join(' ')}
              />
            )
          })}
        </div>
        {task.escalationLevel === 3 && (
          <span className="text-[10px] font-mono text-[#ef4444]/70 tracking-widest ml-1">
            MAX
          </span>
        )}
      </div>

      <div className="mx-4 h-px bg-border" />

      {/* Bottom section */}
      <div className="px-4 py-3 flex items-center justify-between">
        <span
          className={[
            'inline-flex items-center rounded px-2 py-0.5',
            'text-[10px] font-mono font-semibold tracking-[0.12em] uppercase',
            styles.badgeBg,
            styles.badgeText,
          ].join(' ')}
        >
          {STATUS_LABELS[task.status]}
        </span>
        <span className="text-[11px] text-muted-foreground font-mono tabular-nums">
          updated {relativeDate}
        </span>
      </div>
    </article>
  )
}

function AssigneeChip({
  label,
  person,
}: {
  label: string
  person: { name: string; initials: string }
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
        {label}
      </span>
      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-muted ring-1 ring-border">
        <span className="text-[9px] font-semibold text-muted-foreground tracking-tight leading-none">
          {person.initials}
        </span>
      </div>
      <span className="text-[12px] text-foreground/60 font-medium leading-none">
        {person.name}
      </span>
    </div>
  )
}

export function TaskCardSkeleton() {
  return (
    <div className="flex flex-col gap-0 rounded-lg border border-border border-l-[5px] border-l-muted bg-card">
      <div className="px-4 pt-4 pb-3 flex flex-col gap-2">
        <div className="h-[15px] w-3/5 rounded bg-muted animate-pulse" />
        <div className="h-[12px] w-full rounded bg-muted animate-pulse" />
        <div className="h-[12px] w-4/5 rounded bg-muted animate-pulse" />
      </div>
      <div className="mx-4 h-px bg-border" />
      <div className="px-4 py-3 flex flex-col gap-3">
        <div className="h-[13px] w-2/5 rounded bg-muted animate-pulse" />
        <div className="flex gap-4">
          <div className="h-[12px] w-24 rounded bg-muted animate-pulse" />
          <div className="h-[12px] w-24 rounded bg-muted animate-pulse" />
        </div>
      </div>
      <div className="mx-4 h-px bg-border" />
      <div className="px-4 py-2.5 flex items-center gap-2">
        <div className="h-[10px] w-13 rounded bg-muted animate-pulse" />
        <div className="flex gap-1">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-[6px] w-[18px] rounded-[2px] bg-muted animate-pulse" />
          ))}
        </div>
      </div>
      <div className="mx-4 h-px bg-border" />
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="h-[18px] w-20 rounded bg-muted animate-pulse" />
        <div className="h-[11px] w-24 rounded bg-muted animate-pulse" />
      </div>
    </div>
  )
}

export default TaskCard
