import { useEffect, useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
 
type ModeKey = 'consult' | 'approval' | 'risk'
 
const modes: Array<{ key: ModeKey; label: string; accent: string; score: number }> = [
  { key: 'consult', label: '咨询', accent: '#d96c4f', score: 91 },
  { key: 'approval', label: '审批', accent: '#1f7a7a', score: 96 },
  { key: 'risk', label: '监管', accent: '#738b4c', score: 88 },
]
 
const feeds: Record<ModeKey, string[]> = {
  consult: ['政策问答命中知识条款', '生成标准答复草案', '高频问题自动聚类'],
  approval: ['识别缺失附件 2 项', '抽取申报要点 8 条', '生成补正意见草稿'],
  risk: ['投诉热度连续上升', '舆情与热线信号交叉', '触发街道级预警提醒'],
}
 
export default function GovernanceCockpit() {
  const [mode, setMode] = useState<ModeKey>('approval')
  const [tick, setTick] = useState(0)
 
  useEffect(() => {
    const timer = window.setInterval(() => setTick((value) => value + 1), 1200)
    return () => window.clearInterval(timer)
  }, [])
 
  const current = modes.find((item) => item.key === mode) || modes[1]
  const score = Math.min(99, current.score + (tick % 3))
  const circumference = 2 * Math.PI * 52
  const strokeDashoffset = circumference * (1 - score / 100)
 
  const bars = useMemo(
    () =>
      Array.from({ length: 7 }, (_, index) => {
        const base = current.score - 18 + index * 3
        const wave = Math.sin((tick + index) * 0.8) * 6
        return Math.max(22, Math.min(96, Math.round(base + wave)))
      }),
    [current.score, tick],
  )
 
  return (
    <div style={shellStyle}>
      <div style={headerStyle}>
        <div>
          <div style={eyebrowStyle}>React Hooks Live Component</div>
          <h3 style={titleStyle}>OpenClaw 场景驾驶舱</h3>
        </div>
        <div style={modeRowStyle}>
          {modes.map((item) => {
            const active = item.key === mode
            return (
              <button
                key={item.key}
                onClick={() => setMode(item.key)}
                style={{
                  ...modeButtonStyle,
                  borderColor: active ? item.accent : 'rgba(23,32,51,0.08)',
                  background: active ? `${item.accent}18` : 'rgba(255,255,255,0.72)',
                  color: active ? '#172033' : 'rgba(23,32,51,0.72)',
                }}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>
 
      <div style={contentStyle}>
        <div style={ringCardStyle}>
          <svg width="150" height="150" viewBox="0 0 140 140">
            <circle cx="70" cy="70" r="52" fill="none" stroke="rgba(23,32,51,0.08)" strokeWidth="12" />
            <circle
              cx="70"
              cy="70"
              r="52"
              fill="none"
              stroke={current.accent}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 70 70)"
              style={{ transition: 'stroke-dashoffset 400ms ease, stroke 300ms ease' }}
            />
            <text x="70" y="66" textAnchor="middle" style={scoreTextStyle}>
              {score}
            </text>
            <text x="70" y="87" textAnchor="middle" style={scoreLabelStyle}>
              readiness
            </text>
          </svg>
          <div>
            <div style={metaLabelStyle}>当前模式</div>
            <div style={{ ...metaValueStyle, color: current.accent }}>{current.label}</div>
            <p style={metaCopyStyle}>指标每 1.2 秒刷新一次，模拟实时工单、审批或预警面板。</p>
          </div>
        </div>
 
        <div style={sideColStyle}>
          <div style={miniCardStyle}>
            <div style={miniTitleStyle}>趋势柱</div>
            <div style={barsStyle}>
              {bars.map((value, index) => (
                <div key={`${mode}-${index}`} style={barWrapStyle}>
                  <div
                    style={{
                      ...barStyle,
                      height: `${value}%`,
                      background: `linear-gradient(180deg, ${current.accent}, rgba(255,255,255,0.88))`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
 
          <div style={miniCardStyle}>
            <div style={miniTitleStyle}>事件流</div>
            <div style={feedStyle}>
              {feeds[mode].map((item, index) => (
                <div key={item} style={feedItemStyle}>
                  <span
                    style={{
                      ...pulseStyle,
                      background: index === tick % feeds[mode].length ? current.accent : 'rgba(23,32,51,0.14)',
                      transform: index === tick % feeds[mode].length ? 'scale(1.15)' : 'scale(1)',
                    }}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
 
const shellStyle: CSSProperties = {
  borderRadius: 26,
  padding: '18px 18px 16px',
  background:
    'linear-gradient(135deg, rgba(255,255,255,0.92), rgba(243,234,215,0.82)), radial-gradient(circle at top right, rgba(133,212,207,0.25), transparent 35%)',
  border: '1px solid rgba(23,32,51,0.08)',
  boxShadow: '0 22px 50px rgba(23,32,51,0.1)',
  color: '#172033',
}
 
const headerStyle: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: 12,
  alignItems: 'flex-start',
}
 
const eyebrowStyle: CSSProperties = {
  display: 'inline-flex',
  fontSize: 11,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  padding: '4px 10px',
  borderRadius: 999,
  background: 'rgba(31,122,122,0.1)',
  color: '#1f7a7a',
}
 
const titleStyle: CSSProperties = {
  margin: '10px 0 0',
  fontSize: 24,
  lineHeight: 1.15,
}
 
const modeRowStyle: CSSProperties = {
  display: 'flex',
  gap: 8,
  flexWrap: 'wrap',
  justifyContent: 'flex-end',
}
 
const modeButtonStyle: CSSProperties = {
  borderRadius: 999,
  padding: '8px 12px',
  border: '1px solid rgba(23,32,51,0.08)',
  cursor: 'pointer',
  fontWeight: 600,
  transition: 'all 240ms ease',
}
 
const contentStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1.05fr 1fr',
  gap: 14,
  marginTop: 14,
}
 
const ringCardStyle: CSSProperties = {
  display: 'flex',
  gap: 10,
  alignItems: 'center',
  padding: 12,
  minHeight: 260,
  borderRadius: 22,
  background: 'rgba(255,255,255,0.86)',
  border: '1px solid rgba(23,32,51,0.08)',
}
 
const scoreTextStyle: CSSProperties = {
  fontSize: 30,
  fontWeight: 700,
  fill: '#172033',
}
 
const scoreLabelStyle: CSSProperties = {
  fontSize: 10,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  fill: 'rgba(23,32,51,0.58)',
}
 
const metaLabelStyle: CSSProperties = {
  fontSize: 11,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'rgba(23,32,51,0.52)',
}
 
const metaValueStyle: CSSProperties = {
  marginTop: 6,
  fontSize: 28,
  fontWeight: 700,
}
 
const metaCopyStyle: CSSProperties = {
  marginTop: 10,
  lineHeight: 1.6,
  color: 'rgba(23,32,51,0.68)',
  maxWidth: 220,
}
 
const sideColStyle: CSSProperties = {
  display: 'grid',
  gridTemplateRows: '1fr 1fr',
  gap: 12,
}
 
const miniCardStyle: CSSProperties = {
  borderRadius: 22,
  padding: 12,
  background: 'rgba(255,255,255,0.84)',
  border: '1px solid rgba(23,32,51,0.08)',
}
 
const miniTitleStyle: CSSProperties = {
  fontSize: 13,
  fontWeight: 700,
  marginBottom: 10,
}
 
const barsStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
  gap: 8,
  alignItems: 'end',
  height: 118,
}
 
const barWrapStyle: CSSProperties = {
  height: '100%',
  borderRadius: 999,
  background: 'rgba(23,32,51,0.06)',
  display: 'flex',
  alignItems: 'flex-end',
  overflow: 'hidden',
}
 
const barStyle: CSSProperties = {
  width: '100%',
  borderRadius: 999,
  transition: 'height 360ms ease, background 300ms ease',
}
 
const feedStyle: CSSProperties = {
  display: 'grid',
  gap: 10,
}
 
const feedItemStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '10px 12px',
  borderRadius: 14,
  background: 'rgba(248,248,248,0.82)',
  color: 'rgba(23,32,51,0.8)',
}
 
const pulseStyle: CSSProperties = {
  width: 10,
  height: 10,
  borderRadius: 999,
  transition: 'all 220ms ease',
  display: 'inline-block',
}
