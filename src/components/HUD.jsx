import React from 'react'
import { ROOMS } from '../data/layout'

// 一人称用のHUD。未ロック時は入場（再入場）画面、ロック中はクロスヘアと
// 現在地のインジケータだけを出して視界を邪魔しない。

const HUD = ({ locked, room, entered, onEnter }) => {
  return (
    <div className="hud">
      {/* ===== ロック中の最小UI ===== */}
      <div className={`fp ${locked ? 'is-on' : ''}`}>
        <div className="crosshair" />

        <div className="fp-room">
          <span className="fp-room-no">ROOM {ROOMS[room]?.id}</span>
          <span className="fp-room-name">{ROOMS[room]?.name}</span>
          <span className="fp-room-sub">{ROOMS[room]?.sub}</span>
        </div>

        <div className="fp-dots">
          {ROOMS.map((r, i) => (
            <span key={r.id} className={`fp-dot ${i === room ? 'is-here' : ''}`} />
          ))}
        </div>

        <div className="fp-hint">
          <b>WASD</b> 移動 &nbsp;·&nbsp; <b>MOUSE</b> 視点 &nbsp;·&nbsp; <b>ESC</b> 退室
        </div>
      </div>

      {/* ===== 入場 / 再入場 画面 ===== */}
      {!locked && (
        <div className="enter-screen">
          <div className="enter-inner">
            <div className="enter-kicker">STUDIO TELEMETRY · VOL.07 — ’26</div>
            <h1 className="enter-title">
              FIELD<span className="enter-dot">●</span>INDEX
            </h1>
            <p className="enter-lede">
              三つの部屋を、あるく。
              <br />
              <span className="en">A walkable index — three rooms, three figures.</span>
            </p>

            <ol className="enter-rooms">
              {ROOMS.map((r) => (
                <li key={r.id}>
                  <span className="er-no">{r.id}</span>
                  <span className="er-name">{r.name}</span>
                  <span className="er-sub">{r.sub}</span>
                </li>
              ))}
            </ol>

            <button id="enter" className="enter-btn" onClick={onEnter}>
              <span className="enter-btn-arrow">▶</span>
              {entered ? '再入場 / RESUME' : '入場する / ENTER'}
            </button>

            <div className="enter-controls">
              WASD 移動 &nbsp;·&nbsp; MOUSE 視点 &nbsp;·&nbsp; ESC 退室
              <span className="enter-note">— 入場するとマウスが視点操作に切り替わります</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default HUD
