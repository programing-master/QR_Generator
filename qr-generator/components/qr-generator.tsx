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
  const [isGenerating, setIsGenerating] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const generateQRCode = async (value: string) => {
    if (!value.trim() || !canvasRef.current) {
      setQrCodeUrl("")
      return
    }

    setIsGenerating(true)
    try {
      const ctx = canvasRef.current.getContext("2d")
      if (ctx) {
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
      }

      await QRCode.toCanvas(canvasRef.current, value, {
        width: 300,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
        errorCorrectionLevel: "H"
      })
      
      const url = canvasRef.current.toDataURL("image/png")
      setQrCodeUrl(url)
    } catch (error) {
      console.error("Error generating QR code:", error)
      setQrCodeUrl("")
    } finally {
      setIsGenerating(false)
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      generateQRCode(text)
    }, 200) 

    return () => clearTimeout(timer)
  }, [text])

  const downloadQRCode = () => {
    if (qrCodeUrl && canvasRef.current) {
      const link = document.createElement("a")
      link.href = qrCodeUrl
      link.download = `codigo-qr-${Date.now()}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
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
              disabled={isGenerating}
            />
            <p className="text-xs text-muted-foreground">
              El QR se generará automáticamente mientras escribes
            </p>
          </div>

          {qrCodeUrl && (
            <Button 
              onClick={downloadQRCode} 
              className="w-full" 
              size="lg"
              disabled={isGenerating}
            >
              <Download className="mr-2 h-5 w-5" />
              {isGenerating ? "Generando..." : "Descargar QR"}
            </Button>
          )}
        </CardContent>
      </Card>

      <Card className="border-2">
        <CardHeader>
          <CardTitle>Vista previa</CardTitle>
          <CardDescription>
            {isGenerating ? "Generando QR..." : "Tu código QR aparecerá aquí"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center min-h-[300px] bg-muted rounded-lg p-6">
            {text ? (
              <div className="bg-white p-4 rounded-lg shadow-lg">
                {isGenerating ? (
                  <div className="flex flex-col items-center justify-center w-[300px] h-[300px]">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
                    <p className="text-sm text-muted-foreground">Generando código QR...</p>
                  </div>
                ) : (
                  <>
                    <canvas 
                      ref={canvasRef} 
                      width={300} 
                      height={300}
                      className="max-w-full h-auto border rounded"
                    />
                    <p className="text-xs text-center text-muted-foreground mt-2">
                      Tamaño: 300x300px • Corrección de errores: Alta
                    </p>
                  </>
                )}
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
    </div>
  )
}