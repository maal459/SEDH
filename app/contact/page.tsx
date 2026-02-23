import type { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ContactForm } from "@/components/contact/contact-form"
import {
  Mail,
  MapPin,
  Phone,
  Globe,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Somalia Elections Data Hub team for inquiries, data corrections, partnerships, or feedback.",
}

const CONTACT_INFO = [
  {
    icon: Mail,
    label: "Email",
    value: "info@somaliaelections.org",
    href: "mailto:info@somaliaelections.org",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+252 61 234 5678",
    href: "tel:+252612345678",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Mogadishu, Banadir Region, Somalia",
    href: "#",
  },
  {
    icon: Globe,
    label: "Website",
    value: "somaliaelections.org",
    href: "#",
  },
]

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: "Contact" }]} />

      <div className="mb-12 max-w-3xl">
        <h1 className="text-pretty text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Have questions, feedback, or data corrections? We welcome all inquiries
          from citizens, researchers, journalists, and organizations.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Contact Form */}
        <div className="lg:col-span-2">
          <ContactForm />
        </div>

        {/* Contact Info Sidebar */}
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Contact Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {CONTACT_INFO.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-muted/50"
                  >
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <item.icon className="size-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">{item.label}</p>
                      <p className="text-sm text-foreground">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Office Hours</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Saturday - Thursday</span>
                  <span className="font-medium text-foreground">8:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Friday</span>
                  <span className="font-medium text-foreground">Closed</span>
                </div>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                All times are East Africa Time (EAT, UTC+3)
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Data Corrections</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                If you notice any inaccuracies in our data, please email{" "}
                <a
                  href="mailto:corrections@somaliaelections.org"
                  className="font-medium text-primary hover:underline"
                >
                  corrections@somaliaelections.org
                </a>{" "}
                with the specific data point and your suggested correction along
                with supporting evidence.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
