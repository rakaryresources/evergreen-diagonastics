"use client"

import { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  color: string
  size: number
  rotation: number
  rotationSpeed: number
  opacity: number
  decay: number
  shape: "circle" | "square" | "triangle"
}

const PALETTE = [
  "#0078a3",
  "#00a8cc",
  "#e5a93b",
  "#38b2ac",
  "#63b3ed",
  "#f6ad55",
  "#68d391",
  "#4fd1c5",
]

function createParticle(canvasWidth: number, canvasHeight: number): Particle {
  const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.2
  const velocity = 8 + Math.random() * 10
  const shapes: Array<"circle" | "square" | "triangle"> = ["circle", "square", "triangle"]

  return {
    x: canvasWidth / 2,
    y: canvasHeight - 40,
    vx: Math.cos(angle) * velocity,
    vy: Math.sin(angle) * velocity,
    color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    size: 4 + Math.random() * 6,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.3,
    opacity: 1,
    decay: 0.004 + Math.random() * 0.006,
    shape: shapes[Math.floor(Math.random() * shapes.length)],
  }
}

function drawParticle(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.save()
  ctx.translate(p.x, p.y)
  ctx.rotate(p.rotation)
  ctx.globalAlpha = p.opacity
  ctx.fillStyle = p.color

  switch (p.shape) {
    case "circle":
      ctx.beginPath()
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
      ctx.fill()
      break
    case "square":
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size)
      break
    case "triangle":
      ctx.beginPath()
      ctx.moveTo(0, -p.size / 2)
      ctx.lineTo(p.size / 2, p.size / 2)
      ctx.lineTo(-p.size / 2, p.size / 2)
      ctx.closePath()
      ctx.fill()
      break
  }

  ctx.restore()
}

export function Confetti({ duration = 3500 }: { duration?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      canvas.width = parent.clientWidth
      canvas.height = parent.clientHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const particles: Particle[] = []
    let spawned = 0
    const maxParticles = 180
    const spawnRate = 3 // particles per frame during burst phase
    let elapsed = 0
    let lastTime = performance.now()

    const animate = (time: number) => {
      const dt = time - lastTime
      lastTime = time
      elapsed += dt

      // Spawn particles during first 40% of duration
      if (elapsed < duration * 0.4 && spawned < maxParticles) {
        for (let i = 0; i < spawnRate; i++) {
          if (spawned >= maxParticles) break
          particles.push(createParticle(canvas.width, canvas.height))
          spawned++
        }
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.18 // gravity
        p.vx *= 0.99 // air resistance
        p.rotation += p.rotationSpeed
        p.opacity -= p.decay

        if (p.opacity <= 0 || p.y > canvas.height + 20) {
          particles.splice(i, 1)
          continue
        }

        drawParticle(ctx, p)
      }

      if (elapsed < duration || particles.length > 0) {
        rafRef.current = requestAnimationFrame(animate)
      }
    }

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener("resize", resize)
    }
  }, [duration])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10"
      style={{ width: "100%", height: "100%" }}
    />
  )
}
