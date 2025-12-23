"use client"
import { QRGenerator } from "@/components/qr-generator"

export default function Home() {
  return (
    <main className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Generador de Códigos QR</h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Crea códigos QR personalizados de forma rápida y sencilla. Ingresa tu texto o URL y descarga tu código.
          </p>
        </div>

        <QRGenerator />
      </div>
    </main>
  )
}
