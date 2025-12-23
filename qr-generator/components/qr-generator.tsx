"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Download, QrCode } from "lucide-react"
import QRCode from "qrcode"

export function QRGenerator() {
  const [text, setText] = useState("")
  const [qrCodeUrl, setQrCodeUrl] = useState("")
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (text) {
      generateQRCode(text)
    } else {
      setQrCodeUrl("")
    }
  }, [text])

  const generateQRCode = async (value: string) => {
    try {
      if (canvasRef.current) {
        await QRCode.toCanvas(canvasRef.current, value, {
          width: 300,
          margin: 2,
          color: {
            dark: "#000000",
            light: "#FFFFFF",
          },
        })
        const url = canvasRef.current.toDataURL()
        setQrCodeUrl(url)
      }
    } catch (error) {
      console.error("Error generating QR code:", error)
    }
  }

  const downloadQRCode = () => {
    if (qrCodeUrl) {
      const link = document.createElement("a")
      link.href = qrCodeUrl
      link.download = "codigo-qr.png"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {/* Input Section */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <QrCode className="h-5 w-5" />
            Ingresa tu contenido
          </CardTitle>
          <CardDescription>Escribe el texto o URL que deseas convertir en código QR</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="text-input">Texto o URL</Label>
            <Input
              id="text-input"
              type="text"
              placeholder="https://ejemplo.com o cualquier texto"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="font-mono"
            />
          </div>

          {qrCodeUrl && (
            <Button onClick={downloadQRCode} className="w-full" size="lg">
              <Download className="mr-2 h-5 w-5" />
              Descargar QR
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Preview Section */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Vista previa</CardTitle>
          <CardDescription>Tu código QR aparecerá aquí</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center min-h-[300px] bg-muted rounded-lg p-6">
            {qrCodeUrl ? (
              <div className="bg-white p-4 rounded-lg shadow-lg">
                <canvas ref={canvasRef} className="max-w-full h-auto" />
              </div>
            ) : (
              <div className="text-center text-muted-foreground">
                <QrCode className="h-16 w-16 mx-auto mb-4 opacity-20" />
                <p className="text-sm">Ingresa un texto o URL para generar el código QR</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Hidden canvas for generating QR code */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
