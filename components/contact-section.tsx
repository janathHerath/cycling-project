"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

// ====== MEKA WENAS KARANNA ======
const CONTACT_EMAIL = "janath.me@gmail.com"
const CONTACT_PHONE_DISPLAY = "+94 77 123 4567"
const WHATSAPP_NUMBER = "94771234567" // country code ekka, + nathuwa, 0 nathuwa, spaces nathuwa
// ================================

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [waLink, setWaLink] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")
    setWaLink("")

    const form = e.currentTarget
    const data = new FormData(form)
    const firstName = String(data.get("firstName") || "")
    const lastName = String(data.get("lastName") || "")
    const email = String(data.get("email") || "")
    const travelers = String(data.get("travelers") || "-")
    const dates = String(data.get("dates") || "-")
    const message = String(data.get("message") || "")

    // WhatsApp message eka
    const whatsappText =
      `*New Travel Inquiry*\n\n` +
      `Name: ${firstName} ${lastName}\n` +
      `Email: ${email}\n` +
      `Travelers: ${travelers}\n` +
      `Preferred Dates: ${dates}\n\n` +
      `Message: ${message}`

    try {
      // Mail eka yawanawa
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New Travel Inquiry from ${firstName} ${lastName}`,
          _template: "table",
          name: `${firstName} ${lastName}`,
          email,
          _replyto: email,
          travelers,
          preferred_dates: dates,
          message,
        }),
      })

      const result = await res.json()
      if (!res.ok || result.success === "false" || result.success === false) {
        throw new Error("Email failed")
      }

      // Mail giya passe WhatsApp button eka pennanawa
      setWaLink(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`)
      form.reset()
    } catch {
      setError("Something went wrong. Please try again or contact us on WhatsApp directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-wider">Contact</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-6 text-balance">
              Ready to Experience Our Services?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Are you seeking creative travel experiences? Looking to scale your adventure? Let's connect and start
              planning your Sri Lankan journey.
            </p>

            <div className="space-y-6">
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-foreground">{CONTACT_EMAIL}</p>
                </div>
              </a>
              <a href={`tel:+${WHATSAPP_NUMBER}`} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium text-foreground">{CONTACT_PHONE_DISPLAY}</p>
                </div>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">WhatsApp</p>
                  <p className="font-medium text-foreground">Chat with us</p>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium text-foreground">Sri Lanka</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 md:p-8 shadow-lg border border-border">
            <h3 className="text-xl font-bold text-foreground mb-6">Let's Start Planning</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="text-sm font-medium text-foreground block mb-2">
                    First Name
                  </label>
                  <Input id="firstName" name="firstName" placeholder="John" required />
                </div>
                <div>
                  <label htmlFor="lastName" className="text-sm font-medium text-foreground block mb-2">
                    Last Name
                  </label>
                  <Input id="lastName" name="lastName" placeholder="Doe" required />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-foreground block mb-2">
                  Email
                </label>
                <Input id="email" name="email" type="email" placeholder="john@example.com" required />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="travelers" className="text-sm font-medium text-foreground block mb-2">
                    Number of Travelers
                  </label>
                  <Input id="travelers" name="travelers" type="number" min="1" placeholder="2" />
                </div>
                <div>
                  <label htmlFor="dates" className="text-sm font-medium text-foreground block mb-2">
                    Preferred Dates
                  </label>
                  <Input id="dates" name="dates" type="text" placeholder="e.g., March 2027" />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium text-foreground block mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your travel interests..."
                  rows={4}
                  required
                />
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              {waLink && (
                <div className="rounded-lg border border-border bg-primary/5 p-4 text-sm">
                  <p className="font-medium text-foreground mb-3">
                    Thank you! Your inquiry has been sent by email. Tap below to also send it on WhatsApp for a
                    faster reply.
                  </p>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Continue on WhatsApp
                  </a>
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Submit Inquiry
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}