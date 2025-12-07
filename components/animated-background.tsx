"use client"

import { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
  alpha: number
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let particles: Particle[] = []
    let mouseX = 0
    let mouseY = 0

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const colors = [
      "rgba(139, 92, 246, 0.6)",
      "rgba(236, 72, 153, 0.5)",
      "rgba(59, 130, 246, 0.5)",
      "rgba(168, 85, 247, 0.4)",
      "rgba(79, 70, 229, 0.4)",
    ]

    const createParticles = () => {
      particles = []
      const particleCount = Math.floor((canvas.width * canvas.height) / 15000)

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 3 + 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: Math.random() * 0.5 + 0.2,
        })
      }
    }

    const drawParticle = (particle: Particle) => {
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
      ctx.fillStyle = particle.color
      ctx.fill()

      // Glow effect
      ctx.shadowBlur = 15
      ctx.shadowColor = particle.color
      ctx.fill()
      ctx.shadowBlur = 0
    }

    const connectParticles = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.15 * (1 - distance / 150)})`
            ctx.lineWidth = 0.5
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
    }

    const updateParticle = (particle: Particle) => {
      // Mouse interaction
      const dx = mouseX - particle.x
      const dy = mouseY - particle.y
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance < 200) {
        const force = (200 - distance) / 200
        particle.vx -= (dx / distance) * force * 0.02
        particle.vy -= (dy / distance) * force * 0.02
      }

      particle.x += particle.vx
      particle.y += particle.vy

      // Boundary check
      if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
      if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

      // Slow down
      particle.vx *= 0.99
      particle.vy *= 0.99
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw gradient background
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width / 1.5,
      )
      gradient.addColorStop(0, "rgba(30, 27, 75, 1)")
      gradient.addColorStop(0.5, "rgba(20, 18, 50, 1)")
      gradient.addColorStop(1, "rgba(10, 10, 30, 1)")
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw floating orbs
      const time = Date.now() * 0.001
      ctx.beginPath()
      ctx.arc(
        canvas.width * 0.3 + Math.sin(time * 0.5) * 100,
        canvas.height * 0.3 + Math.cos(time * 0.3) * 50,
        200,
        0,
        Math.PI * 2,
      )
      const orbGradient1 = ctx.createRadialGradient(
        canvas.width * 0.3,
        canvas.height * 0.3,
        0,
        canvas.width * 0.3,
        canvas.height * 0.3,
        200,
      )
      orbGradient1.addColorStop(0, "rgba(139, 92, 246, 0.3)")
      orbGradient1.addColorStop(1, "rgba(139, 92, 246, 0)")
      ctx.fillStyle = orbGradient1
      ctx.fill()

      ctx.beginPath()
      ctx.arc(
        canvas.width * 0.7 + Math.cos(time * 0.4) * 80,
        canvas.height * 0.7 + Math.sin(time * 0.6) * 60,
        150,
        0,
        Math.PI * 2,
      )
      const orbGradient2 = ctx.createRadialGradient(
        canvas.width * 0.7,
        canvas.height * 0.7,
        0,
        canvas.width * 0.7,
        canvas.height * 0.7,
        150,
      )
      orbGradient2.addColorStop(0, "rgba(236, 72, 153, 0.25)")
      orbGradient2.addColorStop(1, "rgba(236, 72, 153, 0)")
      ctx.fillStyle = orbGradient2
      ctx.fill()

      // Update and draw particles
      particles.forEach((particle) => {
        updateParticle(particle)
        drawParticle(particle)
      })

      connectParticles()

      animationFrameId = requestAnimationFrame(animate)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    window.addEventListener("resize", () => {
      resizeCanvas()
      createParticles()
    })
    window.addEventListener("mousemove", handleMouseMove)

    resizeCanvas()
    createParticles()
    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #0f0a1e 100%)" }}
    />
  )
}
