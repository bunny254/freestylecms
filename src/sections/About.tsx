import { Check, Award, Users, Building, Target } from 'lucide-react';
import { siteConfig } from '@/config';

export function About() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-slate-900 text-white">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          <div>
            <span className="inline-block px-4 py-1.5 bg-white/10 text-emerald-400 rounded-full text-sm font-medium mb-4">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              {siteConfig.about.title}
            </h2>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              {siteConfig.about.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-slate-300">
                <Check className="w-5 h-5 text-emerald-400" />
                Licensed & Insured
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Check className="w-5 h-5 text-emerald-400" />
                Award-Winning Designs
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Check className="w-5 h-5 text-emerald-400" />
                100% Client Satisfaction
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <Building className="w-8 h-8 text-emerald-400 mb-4" />
              <div className="text-3xl lg:text-4xl font-bold mb-1">{siteConfig.company.projectsCompleted}</div>
              <div className="text-slate-400">Projects Completed</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <Users className="w-8 h-8 text-cyan-400 mb-4" />
              <div className="text-3xl lg:text-4xl font-bold mb-1">{siteConfig.company.happyClients}</div>
              <div className="text-slate-400">Happy Clients</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <Award className="w-8 h-8 text-amber-400 mb-4" />
              <div className="text-3xl lg:text-4xl font-bold mb-1">{siteConfig.company.awards}</div>
              <div className="text-slate-400">Design Awards</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <Target className="w-8 h-8 text-rose-400 mb-4" />
              <div className="text-3xl lg:text-4xl font-bold mb-1">{siteConfig.company.founded}</div>
              <div className="text-slate-400">Founded</div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 rounded-2xl p-8 border border-emerald-500/20">
            <h3 className="text-xl font-bold mb-4 text-emerald-400">Our Mission</h3>
            <p className="text-slate-300 leading-relaxed">
              {siteConfig.about.mission}
            </p>
          </div>
          <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 rounded-2xl p-8 border border-cyan-500/20">
            <h3 className="text-xl font-bold mb-4 text-cyan-400">Our Vision</h3>
            <p className="text-slate-300 leading-relaxed">
              {siteConfig.about.vision}
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center mb-10">Our Core Values</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.about.values.map((value, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <h4 className="text-lg font-bold mb-2">{value.title}</h4>
                <p className="text-slate-400 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-10">Meet Our Leadership</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {siteConfig.about.team.map((member, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full mx-auto mb-6 flex items-center justify-center text-2xl font-bold text-white">
                  {member.name.charAt(0)}
                </div>
                <h4 className="text-lg font-bold mb-1">{member.name}</h4>
                <div className="text-emerald-400 text-sm mb-4">{member.role}</div>
                <p className="text-slate-400 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
