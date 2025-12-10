import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  XCircle,
  Clock,
  Shield,
  Zap,
  Users,
  TrendingDown,
  Activity,
  Server,
  Wifi,
  Phone,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card">
      <motion.section
        className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,255,150,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,120,255,0.05),transparent_50%)]" />
        
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <motion.div className="space-y-8" variants={fadeInUp}>
              <motion.h1
                className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
                variants={fadeInUp}
              >
                How Does XG Tech Help{" "}
                <span className="text-primary">Businesses Save Money</span>
              </motion.h1>
              
              <motion.p
                className="text-xl text-muted-foreground sm:text-2xl leading-relaxed"
                variants={fadeInUp}
              >
                Tech breaks. Slow support costs you. XG fixes it fast so you save money.
              </motion.p>
              
              <motion.div
                className="flex flex-col gap-4 sm:flex-row"
                variants={fadeInUp}
              >
                <Button
                  size="lg"
                  className="group relative overflow-hidden bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,150,0.5)]"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Book My Free Tech Audit
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                </Button>
                
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 py-6 rounded-full transition-all hover:scale-105"
                >
                  See How Fast We Fix Problems
                </Button>
              </motion.div>
            </motion.div>
            
            <motion.div
              className="relative"
              variants={fadeInUp}
            >
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
              <motion.img
                src="/hero-engineer.png"
                alt="US-based tech engineer monitoring systems"
                className="relative rounded-2xl shadow-2xl ring-1 ring-border"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="px-4 py-16 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="mx-auto max-w-7xl">
          <motion.p
            className="text-center text-sm uppercase tracking-wider text-muted-foreground mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Trusted by Leading Organizations
          </motion.p>
          
          <motion.div
            className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-6 items-center opacity-40"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.4 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="flex items-center justify-center h-20 bg-muted/30 rounded-lg border border-border"
              >
                <div className="text-xs text-muted-foreground font-semibold">PARTNER {i}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="px-4 py-20 sm:px-6 lg:px-8 bg-card/50"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="mx-auto max-w-7xl">
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <h2 className="text-4xl font-bold text-foreground sm:text-5xl mb-6">
              The Tech Problems You Deal With{" "}
              <span className="text-destructive">Every Day</span>
            </h2>
          </motion.div>
          
          <motion.div
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            variants={staggerContainer}
          >
            {[
              { icon: Clock, text: "Slow support" },
              { icon: AlertTriangle, text: "Systems freezing" },
              { icon: Wifi, text: "Network going down" },
              { icon: Phone, text: "Long hold times" },
              { icon: XCircle, text: "Problems never fixed right" },
              { icon: TrendingDown, text: "Losing money" },
            ].map((problem, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-4 rounded-2xl border border-destructive/20 bg-card p-6 hover:border-destructive/40 transition-all"
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex-shrink-0 rounded-full bg-destructive/10 p-3">
                  <problem.icon className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <p className="text-lg font-medium text-foreground">{problem.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="px-4 py-20 sm:px-6 lg:px-8"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <motion.div
              className="relative order-2 lg:order-1"
              variants={fadeInUp}
            >
              <div className="absolute inset-0 bg-primary/10 blur-[100px] rounded-full" />
              <img
                src="/tech-dashboard.png"
                alt="Tech monitoring dashboard"
                className="relative rounded-2xl shadow-2xl ring-1 ring-border"
              />
            </motion.div>
            
            <motion.div className="space-y-8 order-1 lg:order-2" variants={fadeInUp}>
              <h2 className="text-4xl font-bold text-foreground sm:text-5xl">
                How XG <span className="text-primary">Fixes It Fast</span>
              </h2>
              
              <div className="space-y-6">
                {[
                  "24 hour US based monitoring",
                  "Fifteen minute fix expectation",
                  "Hard four hour maximum",
                  "We deduct from your bill if we go over",
                  "Real techs not robots",
                  "Fast honest communication",
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-4"
                    variants={fadeInUp}
                  >
                    <div className="flex-shrink-0 rounded-full bg-primary/10 p-2">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <p className="text-lg text-muted-foreground pt-1">{item}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="px-4 py-20 sm:px-6 lg:px-8 bg-card/50"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="mx-auto max-w-7xl">
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <h2 className="text-4xl font-bold text-foreground sm:text-5xl mb-6">
              What You Get With <span className="text-primary">XG Tech</span>
            </h2>
          </motion.div>
          
          <motion.div
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
            variants={staggerContainer}
          >
            {[
              { icon: Zap, title: "Fast fixes", desc: "Quick solutions when you need them" },
              { icon: TrendingDown, title: "Lower costs", desc: "Save money on tech support" },
              { icon: Activity, title: "Less downtime", desc: "Keep your business running" },
              { icon: Server, title: "Better performance", desc: "Optimized systems that work" },
              { icon: Users, title: "A team that works all day", desc: "24/7 monitoring and support" },
              { icon: Shield, title: "Support you can trust", desc: "Reliable experts at your service" },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 hover:border-primary/50 transition-all"
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="mb-4 inline-flex rounded-full bg-primary/10 p-4 group-hover:bg-primary/20 transition-colors">
                    <benefit.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground">{benefit.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="relative px-4 py-32 sm:px-6 lg:px-8 overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/10"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        
        <div className="relative mx-auto max-w-4xl text-center">
          <motion.h2
            className="text-5xl font-bold text-foreground sm:text-6xl mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Stop Losing Money to{" "}
            <span className="text-primary">Slow Tech Support</span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Your systems should work. Your team should work. You should not be waiting for help.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Button
              size="lg"
              className="group relative overflow-hidden bg-primary text-primary-foreground hover:bg-primary/90 text-xl px-12 py-8 rounded-full transition-all hover:scale-105 hover:shadow-[0_0_50px_rgba(0,255,150,0.6)]"
            >
              <span className="relative z-10 flex items-center gap-3">
                Book Your Free Tech Audit
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{ backgroundSize: "200% 200%" }}
              />
            </Button>
          </motion.div>
        </div>
      </motion.section>

      <footer className="border-t border-border bg-card px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-xl font-bold text-primary mb-4">XG Tech Services</h3>
              <p className="text-muted-foreground">
                Fast tech support that saves you money.
              </p>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>support@xgtech.com</p>
                <p>24/7 US-Based Support</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</p>
                <p className="hover:text-primary transition-colors cursor-pointer">Terms of Service</p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} XG Tech Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
