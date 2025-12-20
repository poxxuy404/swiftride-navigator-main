import Header from "@/components/Header";
import { Car, Shield, Users, Globe, Award, Heart } from "lucide-react";

const stats = [
  { value: "50K+", label: "Active Riders" },
  { value: "10K+", label: "Verified Drivers" },
  { value: "1M+", label: "Rides Completed" },
  { value: "100+", label: "Cities" },
];

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description:
      "Every driver is thoroughly vetted and all rides are GPS-tracked for your peace of mind.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description:
      "We're building a platform that benefits both riders and drivers equally.",
  },
  {
    icon: Globe,
    title: "Eco-Friendly",
    description:
      "Committed to reducing carbon emissions with our growing fleet of electric vehicles.",
  },
  {
    icon: Award,
    title: "Quality Service",
    description:
      "We maintain the highest standards with our 4.9★ average driver rating.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20 md:pt-24">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-12 lg:py-20">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <div className="w-20 h-20 rounded-2xl bg-gradient-gold mx-auto mb-8 flex items-center justify-center shadow-gold">
              <Car className="w-10 h-10 text-primary-foreground" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Redefining Urban{" "}
              <span className="text-gradient-gold">Mobility</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              SwiftRide is more than a taxi app—it's your partner in seamless city travel.
              We connect riders with reliable drivers to make every journey safe,
              comfortable, and efficient.
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y border-border/50 bg-card/30">
          <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="text-center animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <p className="text-3xl md:text-4xl font-bold text-gradient-gold mb-2">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="container mx-auto px-4 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                We believe everyone deserves access to safe, affordable, and reliable
                transportation. Our mission is to connect communities through
                innovative mobility solutions while creating sustainable earning
                opportunities for drivers.
              </p>
              <p className="text-lg text-muted-foreground">
                Founded in 2020, SwiftRide has grown from a small startup to a
                trusted transportation partner serving millions of riders across
                100+ cities worldwide.
              </p>
            </div>
            <div className="relative animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="glass-card p-8 rounded-3xl border border-border/50">
                <div className="grid grid-cols-2 gap-6">
                  {values.map((value, index) => (
                    <div
                      key={value.title}
                      className="text-center p-4"
                      style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                    >
                      <div className="w-12 h-12 rounded-xl bg-secondary mx-auto mb-3 flex items-center justify-center">
                        <value.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground text-sm">
                        {value.title}
                      </h3>
                    </div>
                  ))}
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="container mx-auto px-4 py-16 lg:py-24">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What We Stand For
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our core values guide everything we do, from building features to
              supporting our community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="glass-card p-6 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-secondary mb-4 flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-16 lg:py-24">
          <div className="glass-card p-8 md:p-12 rounded-3xl border border-border/50 text-center animate-fade-in-up">
            <Heart className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Join the SwiftRide Family
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Whether you're a rider looking for reliable transportation or a driver
              seeking flexible earning opportunities, we'd love to have you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/auth?signup=true"
                className="inline-flex items-center justify-center h-12 px-8 rounded-xl bg-gradient-gold text-primary-foreground font-semibold shadow-gold hover:scale-[1.02] transition-transform"
              >
                Start Riding
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center h-12 px-8 rounded-xl border-2 border-primary/30 text-foreground font-semibold hover:border-primary hover:bg-primary/10 transition-all"
              >
                Become a Driver
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 SwiftRide. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Terms
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
