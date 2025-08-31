"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LoginForm } from "@/components/login-form/loginform"

export default function LoginPage() {
  const router = useRouter()

  useEffect(() => {
    // Auto-redirect if already logged in
    const token = typeof window !== "undefined" ? localStorage.getItem("webx-auth") : null
    if (token) {
      router.replace("/dashboard")
    }
  }, [router])

  return (
    <main className="relative isolate min-h-dvh flex items-center justify-center">
      {/* Background Image with Next/Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/images/employee-management-bg-c4XbwXWchbiwBauKvanMw3UvUj3KLm.png"
          alt="Employee Management Background"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
      </div>

      {/* Login Card */}
      <Card className="w-full max-w-md shadow-sm bg-white/80 backdrop-blur-sm border-white/40 dark:bg-black/40 dark:border-white/20">
        <CardHeader className="space-y-2">
          <CardTitle className="text-pretty">WebX Learner EMS</CardTitle>
          <CardDescription className="text-pretty">Admin Dashboard — Sign in to continue</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
          <p className="mt-4 text-xs text-muted-foreground">
            Demo Credentials: <span className="font-medium">Admin@webxlerner.com</span> / <span className="font-medium">webxadmin123</span>
          </p>
        </CardContent>
      </Card>
    </main>
  )
}
