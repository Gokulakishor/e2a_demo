"use client";

import { motion } from "framer-motion";
import {
  School,
  CreditCard,
  Laptop,
  Users,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function PreConference() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-transparent relative overflow-hidden">

      {/* Header */}
      <section className="relative pt-48 pb-24 overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 z-0 opacity-30 select-none pointer-events-none">
          <img
            src="https://res.cloudinary.com/dprjiwgfo/image/upload/c_fill,g_auto,w_1600,h_900,q_auto,a_exif/v1779948840/DSC_6217_1_kpkz2x.jpg"
            alt="NIT Silchar Campus"
            className="w-full h-full object-cover object-center scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
        </div>

        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 text-white"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-200 to-white">
              Pre-Conference Workshop
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-300 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Explore real-time applications of Industry 4.0 through practical
            demonstrations and industrial insights.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 relative">

        {/* NIT Silchar Watermark */}
        <div className="absolute left-0 top-1/3 opacity-[0.02] pointer-events-none select-none z-0 hidden lg:block">
          <img
            src="/logo.svg"
            alt="NIT Silchar watermark"
            className="w-[500px] h-[500px]"
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-16 relative z-10">

          {/* Workshop Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-4"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
              Real time applications of Industry 4.0
            </h2>

            <p className="text-slate-600 text-lg font-normal">
              Pre-Conference Workshop at E2A 2027
            </p>
          </motion.div>

          {/* Organizer */}
          <div className="space-y-8">
            <div className="border-b border-slate-200 pb-4 text-center">
              <h2 className="text-3xl font-semibold text-foreground tracking-tight">
                Workshop Organizer
              </h2>
            </div>

            <div className="flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="max-w-md w-full"
              >
                <Card className="border border-slate-200 bg-white/80 hover:bg-white hover:border-accent hover:shadow-xl rounded-2xl transition-all duration-300 overflow-hidden group relative">

                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary to-accent" />

                  <CardContent className="p-8 text-center flex flex-col items-center">

                    {/* Organizer Photo */}
                    <img
                      src="/speaker/Dr%20Manikandan%20P.jpg"
                      alt="Dr. Manikandan P"
                      className="w-32 h-32 rounded-full object-cover mb-6 border-4 border-primary/10 shadow-md group-hover:scale-105 transition-transform duration-300"
                    />

                    <h3 className="font-semibold text-2xl text-foreground mb-2">
                      Dr. Manikandan P
                    </h3>

                    <p className="text-sm font-normal text-slate-600 leading-relaxed">
                      Solution Architect
                      <br />
                      CodenPlay Robotics, Bangalore
                    </p>

                    <p className="text-sm text-slate-500 mt-3 leading-relaxed font-normal">
                      Industrial Automation and IIoT Technologies
                    </p>

                    {/* CodenPlay Robotics Logo */}
                    <div className="mt-6 pt-5 border-t border-slate-200 w-full flex justify-center">
                      <img
                        src="/public/Logo-CodenPlay.jpg"
                        alt="CodenPlay Robotics Logo"
                        className="w-64 md:w-80 h-auto object-contain"
                      />
                    </div>

                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>

          {/* Workshop Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8 bg-white/60 border border-slate-200 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-xl"
          >
            <h2 className="text-3xl font-semibold text-primary border-b border-slate-200 pb-5">
              Workshop Details
            </h2>

            {/* Workshop Title */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <School className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-normal text-slate-800 mb-1">
                  Workshop Title
                </h3>

                <p className="text-slate-600 font-normal">
                  Real time applications of Industry 4.0
                </p>
              </div>
            </div>

            {/* Eligibility */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <Users className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-normal text-slate-800 mb-1">
                  Eligibility and Prerequisites
                </h3>

                <p className="text-slate-600 font-normal">
                  Engineering students from any branch are eligible to
                  participate.
                </p>
              </div>
            </div>

            {/* Participants */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <Users className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-normal text-slate-800 mb-1">
                  Maximum Number of Participants
                </h3>

                <p className="text-slate-600 font-normal">
                  Approximately 50–60 participants.
                </p>
              </div>
            </div>

            {/* Laptop Requirements */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <Laptop className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-normal text-slate-800 mb-1">
                  Laptop Requirements
                </h3>

                <p className="text-slate-600 font-normal">
                  Participants are required to bring their own laptops.
                  Mac users must have a Windows Virtual Machine installed.
                </p>
              </div>
            </div>

            {/* Registration Fee */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <CreditCard className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-normal text-slate-800 mb-1">
                  Registration Fee
                </h3>

                <p className="text-primary font-normal">
                  ₹500 per participant.
                </p>
              </div>
            </div>

            {/* Separate Registration Note */}
            <div className="border-t border-slate-200 pt-5 mt-2">
              <p className="text-sm md:text-base text-slate-600 font-normal text-center">
                A separate registration is required to attend this
                pre-conference workshop.
              </p>
            </div>

          </motion.div>
        </div>
      </section>
    </div>
  );
}