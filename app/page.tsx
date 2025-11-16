import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CreditCard, BarChart3, Users, Award, Sparkles, Shield, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-pink-800">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-12 h-12 text-pink-300 mr-3" />
            <h1 className="text-6xl font-bold text-white">Velvet</h1>
          </div>
          <p className="text-2xl text-purple-200 mb-4">
            Luxury POS & Loyalty Platform
          </p>
          <p className="text-lg text-purple-300 mb-8 max-w-2xl mx-auto">
            Elevate your nightlife venue with a sophisticated point-of-sale system 
            and customer loyalty program designed for the premium experience.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="bg-pink-500 hover:bg-pink-600 text-white text-lg px-8 py-6">
                <BarChart3 className="w-5 h-5 mr-2" />
                View Dashboard
              </Button>
            </Link>
            <Link href="/pos">
              <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20 text-lg px-8 py-6">
                <CreditCard className="w-5 h-5 mr-2" />
                Try POS System
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
            <CardHeader>
              <CreditCard className="w-12 h-12 mb-4 text-pink-300" />
              <CardTitle>Modern POS System</CardTitle>
              <CardDescription className="text-purple-200">
                Lightning-fast checkout with intuitive interface designed for busy nightlife environments
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
            <CardHeader>
              <Award className="w-12 h-12 mb-4 text-pink-300" />
              <CardTitle>Loyalty Rewards</CardTitle>
              <CardDescription className="text-purple-200">
                Build customer retention with automatic points, VIP tiers, and exclusive perks
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
            <CardHeader>
              <BarChart3 className="w-12 h-12 mb-4 text-pink-300" />
              <CardTitle>Real-time Analytics</CardTitle>
              <CardDescription className="text-purple-200">
                Track sales, customer behavior, and venue performance with live dashboards
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
            <CardHeader>
              <Users className="w-12 h-12 mb-4 text-pink-300" />
              <CardTitle>Customer Management</CardTitle>
              <CardDescription className="text-purple-200">
                Comprehensive profiles with purchase history, preferences, and visit tracking
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
            <CardHeader>
              <Zap className="w-12 h-12 mb-4 text-pink-300" />
              <CardTitle>Fast & Responsive</CardTitle>
              <CardDescription className="text-purple-200">
                Built with Next.js 15 for blazing-fast performance and smooth user experience
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
            <CardHeader>
              <Shield className="w-12 h-12 mb-4 text-pink-300" />
              <CardTitle>Secure & Scalable</CardTitle>
              <CardDescription className="text-purple-200">
                Enterprise-grade security with authentication and role-based access control
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Tech Stack */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Built with Modern Technologies</h2>
          <div className="flex flex-wrap justify-center gap-6 text-purple-200">
            <div className="px-6 py-3 bg-white/10 backdrop-blur-lg rounded-lg border border-white/20">
              Next.js 15
            </div>
            <div className="px-6 py-3 bg-white/10 backdrop-blur-lg rounded-lg border border-white/20">
              React 19
            </div>
            <div className="px-6 py-3 bg-white/10 backdrop-blur-lg rounded-lg border border-white/20">
              TypeScript
            </div>
            <div className="px-6 py-3 bg-white/10 backdrop-blur-lg rounded-lg border border-white/20">
              Tailwind CSS
            </div>
            <div className="px-6 py-3 bg-white/10 backdrop-blur-lg rounded-lg border border-white/20">
              Zustand
            </div>
            <div className="px-6 py-3 bg-white/10 backdrop-blur-lg rounded-lg border border-white/20">
              Clerk Auth
            </div>
          </div>
        </div>

        {/* POC Notice */}
        <div className="mt-20 max-w-3xl mx-auto">
          <Card className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 backdrop-blur-lg border-pink-300/30">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-6 h-6" />
                Proof of Concept Demo
              </h3>
              <p className="text-purple-100 leading-relaxed mb-4">
                This is a fully functional POC showcasing the core features of Velvet. 
                It demonstrates the POS workflow, customer loyalty system, real-time analytics, 
                and admin dashboard capabilities.
              </p>
              <p className="text-purple-100 leading-relaxed">
                The implementation includes mock data for demonstration purposes and is ready 
                to be extended with a real database, payment processing, and additional features 
                for production deployment.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
