import React from 'react';
import { MeetingMinutes, Milestone, formatParticipant } from '../types';
import { Calendar, Users, CheckCircle2, Clock, ExternalLink, Target, Info, MessageSquare, ListTodo, User } from 'lucide-react';
import { cn } from '../lib/utils';

interface Props {
  minutes: MeetingMinutes;
}

const StatusIcon = ({ status }: { status: Milestone['status'] }) => {
  switch (status) {
    case 'completed':
      return <CheckCircle2 className="w-4 h-4 text-green-500" />;
    case 'current':
      return <Clock className="w-4 h-4 text-blue-500 animate-pulse" />;
    default:
      return <div className="w-4 h-4 rounded-full border-2 border-gray-200" />;
  }
};

export const MinutesPreview: React.FC<Props> = ({ minutes }) => {
  return (
    <div id="minutes-content" className="bg-white shadow-2xl rounded-[2.5rem] overflow-hidden border border-gray-100 max-w-5xl mx-auto my-8 font-sans text-gray-800">
      {/* Header Section */}
      <header className="bg-[#0056b3] p-10 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10">
              {minutes.meetingType}
            </span>
            <div className="h-1 w-1 rounded-full bg-white/40" />
            <span className="text-blue-100 text-xs font-medium flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> {minutes.date}
            </span>
          </div>
          <h1 className="text-4xl font-black tracking-tight mb-4 leading-tight">{minutes.title}</h1>
          <div className="flex items-center gap-2 text-blue-50/80 text-sm">
            <Info className="w-4 h-4" />
            <p className="italic font-medium">{minutes.topicPurpose}</p>
          </div>
        </div>
      </header>

      <div className="p-10 space-y-12">
        {/* Project Status Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-50 rounded-xl">
              <Target className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-tight">Project Status: <span className="text-blue-600">{minutes.projectStatus.category}</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {minutes.projectStatus.milestones.map((m, i) => (
              <div 
                key={i} 
                className={cn(
                  "flex items-center justify-between p-4 rounded-2xl border transition-all duration-300",
                  m.status === 'completed' ? "bg-green-50/30 border-green-100 shadow-sm" :
                  m.status === 'current' ? "bg-blue-50/50 border-blue-200 shadow-md ring-1 ring-blue-100" :
                  "bg-gray-50/50 border-gray-100"
                )}
              >
                <span className={cn(
                  "text-sm font-semibold",
                  m.status === 'completed' ? "text-green-700" :
                  m.status === 'current' ? "text-blue-700" :
                  "text-gray-500"
                )}>{m.label}</span>
                <StatusIcon status={m.status} />
              </div>
            ))}
          </div>
        </section>

        {/* Participants Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-indigo-50 rounded-xl">
                <User className="w-5 h-5 text-indigo-600" />
              </div>
              <h2 className="text-lg font-bold text-gray-900 uppercase tracking-tight">Host</h2>
            </div>
            <div className="space-y-3">
              {minutes.participants.host.map((p, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-md transition-all group">
                  <div>
                    <p className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{p.name}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{p.dept}</p>
                  </div>
                  <a href={`mailto:${p.email}`} className="p-2 bg-white rounded-lg border border-gray-200 text-gray-400 hover:text-indigo-600 hover:border-indigo-200 transition-all">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-50 rounded-xl">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
              <h2 className="text-lg font-bold text-gray-900 uppercase tracking-tight">Attendance</h2>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {minutes.participants.attendance.map((p, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-md transition-all group">
                  <div>
                    <p className="font-bold text-gray-900 group-hover:text-purple-600 transition-colors">{p.name}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{p.dept}</p>
                  </div>
                  <a href={`mailto:${p.email}`} className="p-2 bg-white rounded-lg border border-gray-200 text-gray-400 hover:text-purple-600 hover:border-purple-200 transition-all">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Slides Link Section */}
        {minutes.slidesLink && (
          <section className="p-6 bg-gray-900 rounded-[2rem] text-white flex items-center justify-between group cursor-pointer hover:bg-black transition-all shadow-xl">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/10 rounded-2xl">
                <ExternalLink className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Meeting Slides & Resources</h3>
                <p className="text-gray-400 text-sm">Access the presentation materials and shared documents.</p>
              </div>
            </div>
            <a 
              href={minutes.slidesLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-900/20"
            >
              Open Slides
            </a>
          </section>
        )}

        {/* Alignments Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-amber-50 rounded-xl">
              <MessageSquare className="w-5 h-5 text-amber-600" />
            </div>
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-tight">Alignment / Decisions</h2>
          </div>
          <div className="space-y-4">
            {minutes.alignments.map((align, i) => (
              <div key={i} className="flex gap-4 p-5 bg-amber-50/30 rounded-2xl border border-amber-100/50 relative overflow-hidden group">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-400" />
                <div className="mt-1">
                  <CheckCircle2 className="w-5 h-5 text-amber-500" />
                </div>
                <p className="text-gray-700 font-medium leading-relaxed">{align}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Next Steps Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-emerald-50 rounded-xl">
              <ListTodo className="w-5 h-5 text-emerald-600" />
            </div>
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-tight">Next Steps / OPLs</h2>
          </div>
          <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-100">
                  <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Action Item</th>
                  <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Responsible</th>
                  <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Due Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {minutes.nextSteps.map((step, i) => (
                  <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <p className="text-sm font-bold text-gray-900">{step.action}</p>
                    </td>
                    <td className="px-6 py-5">
                      <span className="px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-black rounded-full uppercase tracking-wider">
                        {step.owner}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-xs font-medium text-gray-500">{step.date}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-gray-50 p-8 border-t border-gray-100 flex justify-between items-center">
        <div className="flex items-center gap-2 opacity-30 grayscale">
          <div className="w-8 h-8 bg-blue-600 rounded-lg" />
          <span className="font-black tracking-tighter text-xl uppercase">Minutes</span>
        </div>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          Generated by Meeting Minutes AI • {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
};

