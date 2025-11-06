import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Cpu,
  Blocks,
  FileCheck,
  ArrowRight,
  Package,
  Factory,
  Truck,
  Store,
  User,
  Scale,
  FlaskConical,
  MessageSquare,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Logo } from '@/components/logo';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';

const featureIcons = {
  "End-to-end drug traceability": <ShieldCheck className="h-8 w-8 text-primary" />,
  "IoT-based environmental monitoring": <Cpu className="h-8 w-8 text-primary" />,
  "Blockchain data integrity": <Blocks className="h-8 w-8 text-primary" />,
  "FDA compliance and automation": <FileCheck className="h-8 w-8 text-primary" />,
};

const features = [
  "End-to-end drug traceability",
  "IoT-based environmental monitoring",
  "Blockchain data integrity",
  "FDA compliance and automation",
];

const problems = [
  "Counterfeit drugs entering the market",
  "Data tampering and lack of transparency",
  "Inefficient manual verification processes",
  "Weak traceability across multiple stakeholders",
];

const objectives = [
  "Creating a digital ledger for end-to-end traceability.",
  "Integrating IoT simulations for environmental condition tracking.",
  "Developing role-based dashboards for stakeholders.",
  "Automating FDA approval workflows using smart contracts.",
  "Generating tamper alerts and real-time notifications.",
];

const stakeholders = [
  { name: 'Ingredient Supplier', icon: <FlaskConical className="h-10 w-10 text-primary" /> },
  { name: 'Manufacturer', icon: <Factory className="h-10 w-10 text-primary" /> },
  { name: 'Repackager', icon: <Package className="h-10 w-10 text-primary" /> },
  { name: 'Distributor', icon: <Truck className="h-10 w-10 text-primary" /> },
  { name: 'Pharmacy', icon: <Store className="h-10 w-10 text-primary" /> },
  { name: 'Patient', icon: <User className="h-10 w-10 text-primary" /> },
];

const architectureImage = PlaceHolderImages.find(p => p.id === 'architecture-diagram');
const iotImage = PlaceHolderImages.find(p => p.id === 'iot-image');
const useCaseImage = PlaceHolderImages.find(p => p.id === 'use-case-image');

const workflowSteps = [
    "Supplier sells materials to the manufacturer.",
    "Manufacturer requests FDA approval and produces drugs.",
    "Drugs are repackaged and distributed.",
    "IoT sensors (simulated in software) monitor logistics.",
    "Pharmacies receive drugs and dispense to patients.",
    "Each stage is logged in the blockchain ledger for transparency."
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex items-center">
            <Logo />
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <nav className="flex items-center space-x-4">
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/register">
                  Register <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="w-full py-20 md:py-32 lg:py-40">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    PharmaTrust: Securing the Pharmaceutical Supply Chain
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    PharmaTrust is a software-based blockchain and IoT solution that ensures drug authenticity, security, and transparency from production to patient delivery.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button size="lg" asChild>
                    <Link href="#features">
                      Explore System
                    </Link>
                  </Button>
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/login">
                      Login / Register
                    </Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://picsum.photos/seed/1/600/600"
                data-ai-hint="pharmaceutical blockchain"
                width={600}
                height={600}
                alt="Hero"
                className="mx-auto aspect-square overflow-hidden rounded-xl object-cover"
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <div key={index} className="flex flex-col items-center text-center space-y-3">
                  {featureIcons[feature as keyof typeof featureIcons]}
                  <h3 className="text-xl font-bold">{feature}</h3>
                  <p className="text-sm text-muted-foreground">Connecting all stakeholders on a single, secure platform.</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Problem Statement Section */}
        <section id="problem" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Challenges in the Pharmaceutical Supply Chain</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  PharmaTrust addresses key industry issues through digital monitoring, blockchain security, and automated verification.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <ul className="grid gap-6">
                  {problems.map((problem, index) => (
                    <li key={index}>
                      <div className="grid gap-1">
                        <h3 className="text-xl font-bold">{problem}</h3>
                        <p className="text-muted-foreground">Our platform provides a robust solution to mitigate this risk.</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <Image
                src="https://picsum.photos/seed/2/550/310"
                data-ai-hint="supply chain problem"
                width={550}
                height={310}
                alt="Problem"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>

        {/* Objectives Section */}
        <section id="objectives" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Project Objectives</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed mt-4">
              PharmaTrust aims to build a secure and traceable pharmaceutical ecosystem.
            </p>
            <div className="mx-auto mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {objectives.map((objective, index) => (
                <Card key={index} className="text-left">
                  <CardHeader>
                    <CardTitle className="flex items-start gap-2">
                        <span className="text-primary font-bold text-2xl">{index + 1}</span>
                        {objective.split(' ').slice(0, 3).join(' ')}...
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{objective}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* System Architecture Section */}
        <section id="architecture" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-center mb-12 font-headline">PharmaTrust Architecture Overview</h2>
            <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Scale className="h-8 w-8 text-primary" />
                  <p><strong>FDA</strong> oversees approval and compliance.</p>
                </div>
                <div className="flex items-center gap-4">
                  <Cpu className="h-8 w-8 text-primary" />
                  <p><strong>IoT (simulated)</strong> monitors temperature, pressure, and transport conditions.</p>
                </div>
                <div className="flex items-center gap-4">
                  <Blocks className="h-8 w-8 text-primary" />
                  <p><strong>Blockchain ledger</strong> secures transaction records.</p>
                </div>
                <div className="flex items-center gap-4">
                  <FileCheck className="h-8 w-8 text-primary" />
                  <p><strong>Smart contracts</strong> automate workflows.</p>
                </div>
                {architectureImage && (
                  <Image
                    src={architectureImage.imageUrl}
                    data-ai-hint={architectureImage.imageHint}
                    width={550}
                    height={310}
                    alt="Architecture"
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full mt-8"
                  />
                )}
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-2xl font-bold">Stakeholder Chain</h3>
                <div className="flex flex-wrap gap-4 items-center">
                  {stakeholders.map((stakeholder, index) => (
                    <div key={stakeholder.name} className="flex items-center gap-4">
                      <div className="flex flex-col items-center gap-2">
                        {stakeholder.icon}
                        <span className="text-sm font-medium">{stakeholder.name}</span>
                      </div>
                      {index < stakeholders.length - 1 && <ArrowRight className="h-6 w-6 text-muted-foreground hidden md:block" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow Section */}
        <section id="workflow" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">End-to-End Workflow</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                        Follow the journey of a drug through the PharmaTrust ecosystem, ensuring security and transparency at every step.
                    </p>
                </div>
                <div className="relative mt-12">
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block"></div>
                    {workflowSteps.map((step, index) => (
                        <div key={index} className="relative mb-8 flex items-center w-full">
                            <div className="hidden md:block absolute left-1/2 -translate-x-1/2 -translate-y-1/2">
                                <div className="z-10 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">{index + 1}</div>
                            </div>
                            <Card className={`w-full md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'}`}>
                                <CardContent className="p-6">
                                    <p>{step}</p>
                                </CardContent>
                            </Card>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="w-full py-12 md:py-24 lg:py-32 border-t">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">Join the PharmaTrust Network</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Be part of a secure and transparent pharmaceutical future. Collaborate, test, or contribute to the next generation of trusted drug traceability systems.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <div className="flex gap-2">
                <Button>Contact Us</Button>
                <Button variant="secondary">Request a Demo</Button>
                <Button variant="outline">Partner with PharmaTrust</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Feedback Section */}
        <section id="feedback" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">Share Your Feedback</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We value your input. Let us know how we can improve the PharmaTrust platform.
              </p>
            </div>
            <div className="mx-auto w-full max-w-lg space-y-4">
              <Card>
                <CardContent className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2 text-left">
                      <Label htmlFor="feedback-name">Name</Label>
                      <Input id="feedback-name" placeholder="Enter your name" />
                    </div>
                    <div className="space-y-2 text-left">
                      <Label htmlFor="feedback-email">Email</Label>
                      <Input id="feedback-email" type="email" placeholder="Enter your email" />
                    </div>
                  </div>
                  <div className="space-y-2 text-left">
                    <Label htmlFor="feedback-message">Message</Label>
                    <Textarea id="feedback-message" placeholder="Enter your feedback" className="min-h-[120px]" />
                  </div>
                  <Button type="submit" className="w-full">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Submit Feedback
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 PharmaTrust. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
