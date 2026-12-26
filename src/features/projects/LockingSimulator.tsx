import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Lock, LockOpen, Play, RotateCcw } from 'lucide-react'
import { useLanguage } from '../../app/LanguageContext'
import { EASE_SMOOTH } from '../../shared/Motion'

type SimMode = 'unlocked' | 'locked'

interface LogEntry {
  time: string
  text: string
  tone: 'info' | 'ok' | 'warn' | 'err'
}

const INITIAL_BALANCE = 100000
const WITHDRAW_AMOUNT = 70000

function formatVnd(amount: number, locale: 'vi' | 'en') {
  return locale === 'vi'
    ? `${amount.toLocaleString('vi-VN')}đ`
    : `${amount.toLocaleString('en-US')} VND`
}

export function LockingSimulator() {
  const { locale } = useLanguage()
  const [mode, setMode] = useState<SimMode>('unlocked')
  const [running, setRunning] = useState(false)
  const [balance, setBalance] = useState(INITIAL_BALANCE)
  const [lockState, setLockState] = useState<'UNLOCKED' | 'LOCKED'>('UNLOCKED')
  const [progressA, setProgressA] = useState(0)
  const [progressB, setProgressB] = useState(0)
  const [statusA, setStatusA] = useState('')
  const [statusB, setStatusB] = useState('')
  const [toneA, setToneA] = useState<'accent' | 'ok' | 'warn' | 'err'>('accent')
  const [toneB, setToneB] = useState<'accent' | 'ok' | 'warn' | 'err'>('accent')
  const [logs, setLogs] = useState<LogEntry[]>([])
  const timersRef = useRef<number[]>([])

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  const reset = () => {
    clearTimers()
    setRunning(false)
    setBalance(INITIAL_BALANCE)
    setLockState('UNLOCKED')
    setProgressA(0)
    setProgressB(0)
    setStatusA(locale === 'vi' ? 'Chờ chạy' : 'Idle')
    setStatusB(locale === 'vi' ? 'Chờ chạy' : 'Idle')
    setToneA('accent')
    setToneB('accent')
    setLogs([])
  }

  useEffect(() => {
    reset()
    return clearTimers
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, locale])

  const schedule = (ms: number, fn: () => void) => {
    timersRef.current.push(window.setTimeout(fn, ms))
  }

  const appendLog = (entry: LogEntry) => {
    setLogs((prev) => [...prev, entry])
  }

  const runSimulation = () => {
    if (running) return
    reset()
    setRunning(true)

    if (mode === 'unlocked') {
      appendLog({
        time: '0ms',
        tone: 'info',
        text:
          locale === 'vi'
            ? 'Gửi đồng thời Tx A và Tx B (không khóa dòng).'
            : 'Dispatching Tx A and Tx B concurrently (no row lock).',
      })

      schedule(260, () => {
        setProgressA(45)
        setStatusA(locale === 'vi' ? 'Đọc balance: 100.000đ' : 'Read balance: 100,000 VND')
        appendLog({
          time: '260ms',
          tone: 'info',
          text: 'Tx A: SELECT balance FROM funds WHERE id = 1; -> 100000',
        })
      })

      schedule(520, () => {
        setProgressB(45)
        setToneB('warn')
        setStatusB(locale === 'vi' ? 'Đọc cũ: 100.000đ' : 'Stale read: 100,000 VND')
        appendLog({
          time: '520ms',
          tone: 'warn',
          text: 'Tx B: SELECT balance FROM funds WHERE id = 1; -> 100000 (stale)',
        })
      })

      schedule(1050, () => {
        setProgressA(100)
        setToneA('ok')
        setBalance(INITIAL_BALANCE - WITHDRAW_AMOUNT)
        setStatusA(locale === 'vi' ? 'COMMIT: 30.000đ' : 'COMMIT: 30,000 VND')
        appendLog({
          time: '1050ms',
          tone: 'ok',
          text: 'Tx A: UPDATE funds SET balance = 30000 WHERE id = 1; COMMIT;',
        })
      })

      schedule(1500, () => {
        setProgressB(100)
        setToneB('err')
        setBalance(-40000)
        setStatusB(locale === 'vi' ? 'COMMIT: -40.000đ' : 'COMMIT: -40,000 VND')
        appendLog({
          time: '1500ms',
          tone: 'err',
          text:
            locale === 'vi'
              ? 'Tx B: UPDATE funds SET balance = -40000; COMMIT; -> Lỗi âm quỹ.'
              : 'Tx B: UPDATE funds SET balance = -40000; COMMIT; -> Double spend.',
        })
        setRunning(false)
      })
      return
    }

    appendLog({
      time: '0ms',
      tone: 'info',
      text:
        locale === 'vi'
          ? 'Gửi đồng thời Tx A và Tx B với SELECT ... FOR UPDATE.'
          : 'Dispatching Tx A and Tx B with SELECT ... FOR UPDATE.',
    })

    schedule(260, () => {
      setLockState('LOCKED')
      setProgressA(48)
      setStatusA(locale === 'vi' ? 'Đang giữ lock (100.000đ)' : 'Holding lock (100,000 VND)')
      appendLog({
        time: '260ms',
        tone: 'info',
        text: 'Tx A: BEGIN; SELECT balance FROM funds WHERE id = 1 FOR UPDATE;',
      })
    })

    schedule(520, () => {
      setProgressB(25)
      setToneB('warn')
      setStatusB(locale === 'vi' ? 'Chờ Tx A nhả khóa' : 'Waiting for lock')
      appendLog({
        time: '520ms',
        tone: 'warn',
        text: 'Tx B: Blocked waiting on row lock (id = 1)...',
      })
    })

    schedule(1150, () => {
      setProgressA(100)
      setToneA('ok')
      setBalance(INITIAL_BALANCE - WITHDRAW_AMOUNT)
      setStatusA(locale === 'vi' ? 'COMMIT: 30.000đ' : 'COMMIT: 30,000 VND')
      appendLog({
        time: '1150ms',
        tone: 'ok',
        text: 'Tx A: UPDATE funds SET balance = 30000; COMMIT; (lock released)',
      })
    })

    schedule(1680, () => {
      setProgressB(100)
      setToneB('err')
      setLockState('UNLOCKED')
      setStatusB(locale === 'vi' ? 'ROLLBACK: Không đủ số dư' : 'ROLLBACK: Insufficient')
      appendLog({
        time: '1680ms',
        tone: 'ok',
        text:
          locale === 'vi'
            ? 'Tx B: Đọc balance mới = 30000 < 70000 -> ROLLBACK. Số dư an toàn.'
            : 'Tx B: Read balance = 30000 < 70000 -> ROLLBACK. Balance intact.',
      })
      setRunning(false)
    })
  }

  const barColor = (tone: 'accent' | 'ok' | 'warn' | 'err') => {
    if (tone === 'ok') return 'bg-emerald-600'
    if (tone === 'warn') return 'bg-amber-600'
    if (tone === 'err') return 'bg-rose-600'
    return 'bg-[#0F4C81]'
  }

  return (
    <div className="mt-8 pt-8 border-t border-black/[0.08]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div>
          <h4 className="text-[16px] font-semibold text-[#1D1D1F]">
            {locale === 'vi' ? 'Mô phỏng tranh chấp số dư quỹ nhóm' : 'Concurrent Withdrawal Simulation'}
          </h4>
          <p className="text-[14px] font-mono text-[#6E6E73] mt-0.5">
            {locale === 'vi'
              ? 'balance = 100.000đ · Tx A (-70.000đ) · Tx B (-70.000đ)'
              : 'balance = 100,000 VND · Tx A (-70,000 VND) · Tx B (-70,000 VND)'}
          </p>
        </div>

        <div className="inline-flex p-1 rounded-full bg-[#F5F5F7] border border-black/[0.06] self-start">
          {(
            [
              { id: 'unlocked', label: locale === 'vi' ? 'Không khóa' : 'Unlocked' },
              { id: 'locked', label: 'FOR UPDATE' },
            ] as const
          ).map((item) => {
            const active = mode === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={`relative px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  active ? 'text-[#1D1D1F]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="sim-mode-pill"
                    transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                    className="absolute inset-0 bg-white rounded-full shadow-xs"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 items-stretch">
        <div className="rounded-2xl bg-[#F5F5F7] border border-black/[0.06] p-5 flex flex-col justify-between items-center text-center">
          <span className="font-mono text-[12px] text-[#6E6E73]">funds.balance</span>
          <span
            className={`font-mono text-[26px] font-semibold my-3 ${
              balance < 0 ? 'text-rose-700' : 'text-[#1D1D1F]'
            }`}
          >
            {formatVnd(balance, locale)}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-medium px-2.5 py-1 rounded-full ${
              lockState === 'LOCKED'
                ? 'bg-amber-600/10 text-amber-800'
                : 'bg-black/[0.05] text-[#6E6E73]'
            }`}
          >
            {lockState === 'LOCKED' ? (
              <Lock className="w-3 h-3" aria-hidden="true" />
            ) : (
              <LockOpen className="w-3 h-3" aria-hidden="true" />
            )}
            {lockState}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {[
            { name: 'Tx A', status: statusA, progress: progressA, tone: toneA },
            { name: 'Tx B', status: statusB, progress: progressB, tone: toneB },
          ].map((tx) => (
            <div
              key={tx.name}
              className="rounded-2xl bg-[#F5F5F7] border border-black/[0.06] px-4 py-3.5"
            >
              <div className="flex items-center justify-between gap-2 text-[13px] mb-2">
                <span className="font-mono font-semibold text-[#1D1D1F]">{tx.name}</span>
                <span className="font-mono text-[#6E6E73] text-[12px]">{tx.status}</span>
              </div>
              <div className="h-2 rounded-full bg-black/[0.06] overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${barColor(tx.tone)}`}
                  animate={{ width: `${tx.progress}%` }}
                  transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                />
              </div>
            </div>
          ))}

          <div className="flex items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={runSimulation}
              disabled={running}
              className="btn-glass-dark inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium disabled:opacity-50 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{locale === 'vi' ? 'Chạy mô phỏng' : 'Run'}</span>
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-black/[0.1] text-[#1D1D1F] text-[13px] font-medium hover:border-[#0F4C81] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{locale === 'vi' ? 'Đặt lại' : 'Reset'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-[#1D1D1F] text-[#F5F5F7] font-mono text-[12.5px] leading-[1.65] p-4 min-h-[112px] max-h-[200px] overflow-y-auto">
        {logs.length === 0 ? (
          <div className="text-[#9CA3AF]">
            {locale === 'vi'
              ? '-- Nhấn "Chạy mô phỏng" để xem log giao dịch SQL.'
              : '-- Click "Run" to inspect SQL transaction logs.'}
          </div>
        ) : (
          logs.map((entry, idx) => (
            <div
              key={`${entry.time}-${idx}`}
              className={
                entry.tone === 'ok'
                  ? 'text-emerald-400'
                  : entry.tone === 'warn'
                    ? 'text-amber-300'
                    : entry.tone === 'err'
                      ? 'text-rose-400'
                      : 'text-sky-300'
              }
            >
              <span className="text-[#9CA3AF] mr-2">[{entry.time}]</span>
              {entry.text}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
