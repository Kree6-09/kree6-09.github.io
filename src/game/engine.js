const PLAYER_W = 34
const PLAYER_H = 34
const PLAYER_SPEED = 420
const BULLET_SPEED = 620
const ENEMY_BULLET_SPEED = 260
const PLAYER_FIRE_RATE = 0.16
const INVULN_TIME = 1.6
const START_LIVES = 3

function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
}

function rand(min, max) {
  return min + Math.random() * (max - min)
}

export function createGame(canvas, { onHud, onGameOver }) {
  const ctx = canvas.getContext('2d')
  let width = 0
  let height = 0
  let dpr = Math.min(window.devicePixelRatio || 1, 2)

  function resize() {
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  resize()
  window.addEventListener('resize', resize)

  const keys = new Set()
  function onKeyDown(e) {
    keys.add(e.code)
    if (e.code === 'Space') e.preventDefault()
  }
  function onKeyUp(e) {
    keys.delete(e.code)
  }
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)

  let pointerActive = false
  let pointerX = 0
  let pointerY = 0
  function toLocal(clientX, clientY) {
    const rect = canvas.getBoundingClientRect()
    return { x: clientX - rect.left, y: clientY - rect.top }
  }
  function onPointerDown(e) {
    pointerActive = true
    const p = toLocal(e.clientX, e.clientY)
    pointerX = p.x
    pointerY = p.y
  }
  function onPointerMove(e) {
    if (!pointerActive) return
    const p = toLocal(e.clientX, e.clientY)
    pointerX = p.x
    pointerY = p.y
  }
  function onPointerUp() {
    pointerActive = false
  }
  canvas.addEventListener('pointerdown', onPointerDown)
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)

  let state = 'idle'
  let raf = null
  let last = 0
  let hudTimer = 0

  let player
  let bullets
  let enemyBullets
  let enemies
  let particles
  let stars
  let spawnTimer
  let spawnInterval
  let elapsed
  let score
  let wave

  function reset() {
    player = {
      x: width / 2 - PLAYER_W / 2,
      y: height - PLAYER_H - 40,
      w: PLAYER_W,
      h: PLAYER_H,
      fireCooldown: 0,
      lives: START_LIVES,
      invuln: 0,
    }
    bullets = []
    enemyBullets = []
    enemies = []
    particles = []
    stars = Array.from({ length: 90 }, () => ({
      x: rand(0, width),
      y: rand(0, height),
      speed: rand(30, 140),
      size: rand(1, 2.6),
    }))
    spawnTimer = 0
    spawnInterval = 1.15
    elapsed = 0
    score = 0
    wave = 1
  }

  function spawnEnemy() {
    const roll = Math.random()
    const x = rand(24, Math.max(24, width - 24 - 28))
    if (roll < 0.55) {
      enemies.push({
        type: 'grunt',
        x,
        y: -30,
        w: 28,
        h: 24,
        vx: 0,
        vy: rand(70, 110) + wave * 4,
        hp: 1,
        fireCooldown: rand(0.8, 2.2),
        t: 0,
        color: '#ff5d73',
      })
    } else if (roll < 0.85) {
      enemies.push({
        type: 'zigzag',
        x,
        y: -30,
        w: 26,
        h: 22,
        vx: rand(60, 110) * (Math.random() < 0.5 ? -1 : 1),
        vy: rand(60, 90) + wave * 3,
        hp: 2,
        fireCooldown: rand(1, 2.5),
        t: rand(0, 10),
        color: '#ffb84d',
      })
    } else {
      enemies.push({
        type: 'brute',
        x,
        y: -40,
        w: 40,
        h: 34,
        vx: 0,
        vy: rand(40, 60) + wave * 2,
        hp: 4,
        fireCooldown: rand(0.5, 1.2),
        t: 0,
        color: '#c86bff',
      })
    }
  }

  function spawnExplosion(x, y, color, count = 14) {
    for (let i = 0; i < count; i++) {
      const angle = rand(0, Math.PI * 2)
      const speed = rand(40, 220)
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: rand(0.3, 0.7),
        color,
      })
    }
  }

  function damagePlayer() {
    if (player.invuln > 0) return
    player.lives -= 1
    player.invuln = INVULN_TIME
    spawnExplosion(player.x + player.w / 2, player.y + player.h / 2, '#7fd8ff', 20)
    if (player.lives <= 0) {
      state = 'gameover'
      onGameOver({ score, wave })
    }
  }

  function update(dt) {
    elapsed += dt
    wave = 1 + Math.floor(elapsed / 18)
    spawnInterval = Math.max(0.28, 1.15 - wave * 0.07)

    for (const s of stars) {
      s.y += s.speed * dt
      if (s.y > height) {
        s.y = 0
        s.x = rand(0, width)
      }
    }

    let dx = 0
    let dy = 0
    if (keys.has('ArrowLeft') || keys.has('KeyA')) dx -= 1
    if (keys.has('ArrowRight') || keys.has('KeyD')) dx += 1
    if (keys.has('ArrowUp') || keys.has('KeyW')) dy -= 1
    if (keys.has('ArrowDown') || keys.has('KeyS')) dy += 1

    if (dx !== 0 || dy !== 0) {
      const len = Math.hypot(dx, dy) || 1
      player.x += (dx / len) * PLAYER_SPEED * dt
      player.y += (dy / len) * PLAYER_SPEED * dt
    } else if (pointerActive) {
      const targetX = pointerX - player.w / 2
      const targetY = pointerY - player.h / 2
      const lerp = Math.min(1, dt * 14)
      player.x += (targetX - player.x) * lerp
      player.y += (targetY - player.y) * lerp
    }

    player.x = Math.max(6, Math.min(width - player.w - 6, player.x))
    player.y = Math.max(6, Math.min(height - player.h - 6, player.y))

    player.fireCooldown -= dt
    if (player.fireCooldown <= 0) {
      player.fireCooldown = PLAYER_FIRE_RATE
      bullets.push({
        x: player.x + player.w / 2 - 2,
        y: player.y - 6,
        w: 4,
        h: 12,
        vy: -BULLET_SPEED,
      })
      if (wave >= 3) {
        bullets.push({ x: player.x + 4, y: player.y + 4, w: 4, h: 12, vy: -BULLET_SPEED, vx: -60 })
        bullets.push({ x: player.x + player.w - 8, y: player.y + 4, w: 4, h: 12, vy: -BULLET_SPEED, vx: 60 })
      }
    }

    if (player.invuln > 0) player.invuln -= dt

    spawnTimer -= dt
    if (spawnTimer <= 0) {
      spawnTimer = spawnInterval
      spawnEnemy()
    }

    for (const b of bullets) {
      b.y += b.vy * dt
      if (b.vx) b.x += b.vx * dt
    }
    bullets = bullets.filter((b) => b.y + b.h > -20)

    for (const b of enemyBullets) {
      b.y += b.vy * dt
      b.x += (b.vx || 0) * dt
    }
    enemyBullets = enemyBullets.filter((b) => b.y < height + 20)

    for (const e of enemies) {
      e.t += dt
      if (e.type === 'zigzag') {
        e.x += Math.sin(e.t * 3) * 90 * dt
      }
      e.y += e.vy * dt
      e.fireCooldown -= dt
      if (e.fireCooldown <= 0 && e.y > 0 && e.y < height - 80) {
        e.fireCooldown = rand(1.1, 2.4) - wave * 0.05
        const cx = e.x + e.w / 2
        const cy = e.y + e.h
        const angle = Math.atan2(player.y - cy, player.x - cx)
        enemyBullets.push({
          x: cx - 3,
          y: cy,
          w: 6,
          h: 6,
          vy: Math.sin(angle) * ENEMY_BULLET_SPEED,
          vx: Math.cos(angle) * ENEMY_BULLET_SPEED,
        })
      }
    }
    enemies = enemies.filter((e) => {
      if (e.y > height + 60) return false
      return true
    })

    for (const e of enemies) {
      for (const b of bullets) {
        if (b.hit) continue
        if (rectsOverlap({ x: b.x, y: b.y, w: b.w, h: b.h }, e)) {
          b.hit = true
          e.hp -= 1
        }
      }
    }
    const killed = []
    enemies = enemies.filter((e) => {
      if (e.hp <= 0) {
        killed.push(e)
        return false
      }
      return true
    })
    for (const e of killed) {
      const points = e.type === 'brute' ? 40 : e.type === 'zigzag' ? 20 : 10
      score += points
      spawnExplosion(e.x + e.w / 2, e.y + e.h / 2, e.color)
    }
    bullets = bullets.filter((b) => !b.hit)

    const playerBox = { x: player.x, y: player.y, w: player.w, h: player.h }
    for (const e of enemies) {
      if (rectsOverlap(playerBox, e)) {
        e.hp = 0
        damagePlayer()
      }
    }
    enemies = enemies.filter((e) => e.hp > 0)

    for (const b of enemyBullets) {
      if (!b.hit && rectsOverlap(playerBox, { x: b.x, y: b.y, w: b.w, h: b.h })) {
        b.hit = true
        damagePlayer()
      }
    }
    enemyBullets = enemyBullets.filter((b) => !b.hit)

    for (const p of particles) {
      p.life += dt
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.vx *= 0.94
      p.vy *= 0.94
    }
    particles = particles.filter((p) => p.life < p.maxLife)

    hudTimer -= dt
    if (hudTimer <= 0) {
      hudTimer = 0.1
      onHud({ score, lives: player.lives, wave })
    }
  }

  function drawShip(x, y, w, h, blink) {
    if (blink) return
    ctx.save()
    ctx.translate(x + w / 2, y + h / 2)
    ctx.fillStyle = '#5ee6ff'
    ctx.beginPath()
    ctx.moveTo(0, -h / 2)
    ctx.lineTo(w / 2, h / 2)
    ctx.lineTo(0, h / 3)
    ctx.lineTo(-w / 2, h / 2)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#c9fbff'
    ctx.beginPath()
    ctx.arc(0, -2, 4, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  function drawEnemy(e) {
    ctx.save()
    ctx.translate(e.x + e.w / 2, e.y + e.h / 2)
    ctx.fillStyle = e.color
    ctx.beginPath()
    ctx.moveTo(0, e.h / 2)
    ctx.lineTo(e.w / 2, -e.h / 2)
    ctx.lineTo(0, -e.h / 4)
    ctx.lineTo(-e.w / 2, -e.h / 2)
    ctx.closePath()
    ctx.fill()
    ctx.restore()
  }

  function draw() {
    ctx.clearRect(0, 0, width, height)
    const grad = ctx.createLinearGradient(0, 0, 0, height)
    grad.addColorStop(0, '#050814')
    grad.addColorStop(1, '#0d1a33')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, width, height)

    ctx.fillStyle = 'rgba(255,255,255,0.8)'
    for (const s of stars) {
      ctx.globalAlpha = 0.4 + Math.random() * 0.2
      ctx.fillRect(s.x, s.y, s.size, s.size)
    }
    ctx.globalAlpha = 1

    ctx.fillStyle = '#ffe873'
    for (const b of bullets) ctx.fillRect(b.x, b.y, b.w, b.h)

    ctx.fillStyle = '#ff5d73'
    for (const b of enemyBullets) {
      ctx.beginPath()
      ctx.arc(b.x + b.w / 2, b.y + b.h / 2, b.w / 2, 0, Math.PI * 2)
      ctx.fill()
    }

    for (const e of enemies) drawEnemy(e)

    for (const p of particles) {
      const alpha = 1 - p.life / p.maxLife
      ctx.globalAlpha = Math.max(0, alpha)
      ctx.fillStyle = p.color
      ctx.fillRect(p.x - 2, p.y - 2, 4, 4)
    }
    ctx.globalAlpha = 1

    const blink = player.invuln > 0 && Math.floor(player.invuln * 12) % 2 === 0
    drawShip(player.x, player.y, player.w, player.h, blink)
  }

  function loop(ts) {
    if (state !== 'running') return
    const dt = Math.min(0.033, (ts - last) / 1000 || 0)
    last = ts
    update(dt)
    draw()
    raf = requestAnimationFrame(loop)
  }

  function start() {
    reset()
    state = 'running'
    last = performance.now()
    onHud({ score, lives: player.lives, wave })
    raf = requestAnimationFrame(loop)
  }

  function stop() {
    state = 'idle'
    if (raf) cancelAnimationFrame(raf)
  }

  function destroy() {
    stop()
    window.removeEventListener('resize', resize)
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('keyup', onKeyUp)
    canvas.removeEventListener('pointerdown', onPointerDown)
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('pointerup', onPointerUp)
    window.removeEventListener('pointercancel', onPointerUp)
  }

  return { start, stop, destroy }
}
