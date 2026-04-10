import React, { useState, useEffect } from 'react';
import { MeetingMinutes, Participant, Milestone, guessEmail } from '../types';
import { Save, Plus, Trash2, X, Check, User, Users, Link as LinkIcon, Target } from 'lucide-react';
import { cn } from '../lib/utils';

interface Props {
  initialMinutes: MeetingMinutes;
  onSave: (updated: MeetingMinutes) => void;
  onCancel: () => void;
}

const MILESTONES_MAP = {
  'Initiation': ['target/scope fixed', 'requirment clearified', 'idea evaluated', 'Technology Feasibility', 'plant exchange', 'others'],
  'Planning & Execution': ['work package defined', 'technical setup', 'POC', 'trail run/demo', 'optimization phase', 'validation', 'others'],
  'Launch & Closing': ['deliver to one plant', 'validation', 'roll-out', 'review', 'closing'],
  'Other': ['others']
};

export const MinutesEditor: React.FC<Props> = ({ initialMinutes, onSave, onCancel }) => {
  const [minutes, setMinutes] = useState<MeetingMinutes>(initialMinutes);

  // Initialize milestones only when a standard category is selected
  const handleCategoryChange = (cat: string) => {
    const labels = MILESTONES_MAP[cat] || [];
    setMinutes(prev => ({
      ...prev,
      projectStatus: {
        category: cat,
        milestones: labels.length > 0 
          ? labels.map(label => ({ label, status: 'pending' }))
          : prev.projectStatus.milestones
      }
    }));
  };

  const handleChange = (field: keyof MeetingMinutes, value: any) => {
    setMinutes(prev => ({ ...prev, [field]: value }));
  };

  const handleMilestoneStatusChange = (index: number, status: 'completed' | 'current' | 'pending') => {
    setMinutes(prev => {
      const newMilestones = [...prev.projectStatus.milestones];
      
      if (status === 'current') {
        // Mark all previous as completed, this one as current, others as pending
        return {
          ...prev,
          projectStatus: {
            ...prev.projectStatus,
            milestones: newMilestones.map((m, i) => ({
              ...m,
              status: i < index ? 'completed' : (i === index ? 'current' : 'pending')
            }))
          }
        };
      } else {
        // Just update this one
        newMilestones[index] = { ...newMilestones[index], status };
        return {
          ...prev,
          projectStatus: { ...prev.projectStatus, milestones: newMilestones }
        };
      }
    });
  };

  const addParticipant = (type: 'host' | 'attendance') => {
    setMinutes(prev => ({
      ...prev,
      participants: {
        ...prev.participants,
        [type]: [...prev.participants[type], { name: "", dept: "", email: "" }]
      }
    }));
  };

  const updateParticipant = (type: 'host' | 'attendance', index: number, field: keyof Participant, value: string) => {
    setMinutes(prev => {
      const newArr = [...prev.participants[type]];
      const updated = { ...newArr[index], [field]: value };
      
      // Auto-guess email if name is updated and email is empty
      if (field === 'name' && !updated.email) {
        updated.email = guessEmail(value);
      }
      
      newArr[index] = updated;
      return {
        ...prev,
        participants: { ...prev.participants, [type]: newArr }
      };
    });
  };

  const removeParticipant = (type: 'host' | 'attendance', index: number) => {
    setMinutes(prev => {
      const newArr = [...prev.participants[type]];
      newArr.splice(index, 1);
      return {
        ...prev,
        participants: { ...prev.participants, [type]: newArr }
      };
    });
  };

  const standardCategories = ['Initiation', 'Planning & Execution', 'Launch & Closing'];
  const isCustomCategory = !standardCategories.includes(minutes.projectStatus.category);
  const standardMeetingTypes = ['kick-off', 'regular review', 'exchange'];
  const isCustomMeetingType = !standardMeetingTypes.includes(minutes.meetingType);

  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-w-5xl mx-auto">
      <div className="bg-[#0056b3] p-6 text-white flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">Review Meeting Minutes</h2>
          <p className="text-blue-100 text-sm">Verify and refine the details before publishing.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={onCancel} className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors text-sm font-medium flex items-center gap-2">
            <X className="w-4 h-4" /> Cancel
          </button>
          <button onClick={() => onSave(minutes)} className="px-6 py-2 bg-white text-[#0056b3] hover:bg-blue-50 rounded-xl transition-colors text-sm font-bold flex items-center gap-2 shadow-lg">
            <Check className="w-4 h-4" /> Confirm & Preview
          </button>
        </div>
      </div>

      <div className="p-8 space-y-10 max-h-[75vh] overflow-y-auto custom-scrollbar">
        {/* Basic Info */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Meeting Title</label>
            <input 
              type="text" 
              value={minutes.title} 
              onChange={(e) => handleChange('title', e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Date</label>
            <input 
              type="date" 
              value={minutes.date} 
              onChange={(e) => handleChange('date', e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Meeting Type</label>
            <div className="flex gap-2">
              <select 
                value={isCustomMeetingType ? 'other' : minutes.meetingType} 
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === 'other') {
                    handleChange('meetingType', 'New Type');
                  } else {
                    handleChange('meetingType', val);
                  }
                }}
                className="flex-1 p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="kick-off">Kick-off</option>
                <option value="regular review">Regular Review</option>
                <option value="exchange">Exchange</option>
                <option value="other">Other</option>
              </select>
              {isCustomMeetingType && (
                <input 
                  type="text"
                  value={minutes.meetingType === 'other' ? '' : minutes.meetingType}
                  onChange={(e) => handleChange('meetingType', e.target.value)}
                  placeholder="Type custom category..."
                  className="flex-1 p-3 bg-blue-50 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                />
              )}
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Topic / Purpose</label>
            <input 
              type="text" 
              value={minutes.topicPurpose} 
              onChange={(e) => handleChange('topicPurpose', e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="One sentence summary..."
            />
          </div>
        </section>

        {/* Slides Link */}
        <section className="space-y-2">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <LinkIcon className="w-3 h-3" /> Meeting Slides Link
          </label>
          <input 
            type="url" 
            value={minutes.slidesLink} 
            onChange={(e) => handleChange('slidesLink', e.target.value)}
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="https://..."
          />
        </section>

        {/* Project Status */}
        <section className="space-y-6 p-6 bg-blue-50/50 rounded-3xl border border-blue-100">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-blue-900 uppercase tracking-wider flex items-center gap-2">
              <Target className="w-4 h-4" /> Project Status
            </label>
            <div className="flex gap-2">
              {[...standardCategories, 'Other'].map(cat => (
                <button
                  key={cat}
                  onClick={() => {
                    const newCat = cat === 'Other' ? 'New Category' : cat;
                    handleCategoryChange(newCat);
                  }}
                  className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold transition-all",
                    (minutes.projectStatus.category === cat || (cat === 'Other' && isCustomCategory))
                      ? "bg-blue-600 text-white shadow-md" 
                      : "bg-white text-blue-600 border border-blue-200 hover:bg-blue-50"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {isCustomCategory && (
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Custom Category Name</label>
              <input 
                type="text"
                value={minutes.projectStatus.category === 'Other' ? '' : minutes.projectStatus.category}
                onChange={(e) => setMinutes(prev => ({ ...prev, projectStatus: { ...prev.projectStatus, category: e.target.value } }))}
                placeholder="Type custom category..."
                className="w-full p-3 bg-white border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-blue-900"
              />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {minutes.projectStatus.milestones.map((m, i) => (
              <div key={i} className="flex flex-col p-3 bg-white rounded-xl border border-blue-100 shadow-sm gap-2">
                <input 
                  type="text"
                  value={m.label}
                  onChange={(e) => {
                    const newMilestones = [...minutes.projectStatus.milestones];
                    newMilestones[i] = { ...m, label: e.target.value };
                    setMinutes(prev => ({
                      ...prev,
                      projectStatus: { ...prev.projectStatus, milestones: newMilestones }
                    }));
                  }}
                  className="text-xs font-bold text-gray-700 bg-transparent border-b border-transparent hover:border-gray-200 focus:border-blue-400 outline-none py-0.5"
                />
                <select
                  value={m.status}
                  onChange={(e) => handleMilestoneStatusChange(i, e.target.value as any)}
                  className={cn(
                    "text-[10px] font-bold px-2 py-1 rounded-lg outline-none cursor-pointer w-full",
                    m.status === 'completed' ? "bg-green-100 text-green-700" :
                    m.status === 'current' ? "bg-blue-100 text-blue-700" :
                    "bg-gray-100 text-gray-500"
                  )}
                >
                  <option value="pending">Pending</option>
                  <option value="current">Current</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            ))}
            <button 
              onClick={() => setMinutes(prev => ({
                ...prev,
                projectStatus: {
                  ...prev.projectStatus,
                  milestones: [...prev.projectStatus.milestones, { label: "New Milestone", status: 'pending' }]
                }
              }))}
              className="flex flex-col items-center justify-center p-3 bg-blue-50/50 border border-dashed border-blue-200 rounded-xl text-blue-600 hover:bg-blue-50 transition-colors gap-1"
            >
              <Plus className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase">Add Milestone</span>
            </button>
          </div>
        </section>

        {/* Participants */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Host */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                <User className="w-3 h-3" /> Host
              </label>
              <button onClick={() => addParticipant('host')} className="text-blue-600 hover:text-blue-700 text-[10px] font-bold flex items-center gap-1">
                <Plus className="w-3 h-3" /> Add Host
              </button>
            </div>
            <div className="space-y-3">
              {minutes.participants.host.map((p, i) => (
                <div key={i} className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-2 relative group">
                  <button onClick={() => removeParticipant('host', i)} className="absolute top-2 right-2 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                    <Trash2 className="w-3 h-3" />
                  </button>
                  <input 
                    type="text" value={p.name} placeholder="Name"
                    onChange={(e) => updateParticipant('host', i, 'name', e.target.value)}
                    className="w-full bg-transparent border-b border-gray-200 text-sm py-1 outline-none focus:border-blue-400"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input 
                      type="text" value={p.dept} placeholder="Dept (e.g. RBCD/TEF4)"
                      onChange={(e) => updateParticipant('host', i, 'dept', e.target.value)}
                      className="bg-transparent border-b border-gray-200 text-[10px] py-1 outline-none focus:border-blue-400"
                    />
                    <input 
                      type="email" value={p.email} placeholder="Email"
                      onChange={(e) => updateParticipant('host', i, 'email', e.target.value)}
                      className="bg-transparent border-b border-gray-200 text-[10px] py-1 outline-none focus:border-blue-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Attendance */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                <Users className="w-3 h-3" /> Attendance
              </label>
              <button onClick={() => addParticipant('attendance')} className="text-blue-600 hover:text-blue-700 text-[10px] font-bold flex items-center gap-1">
                <Plus className="w-3 h-3" /> Add Attendance
              </button>
            </div>
            <div className="space-y-3">
              {minutes.participants.attendance.map((p, i) => (
                <div key={i} className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-2 relative group">
                  <button onClick={() => removeParticipant('attendance', i)} className="absolute top-2 right-2 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                    <Trash2 className="w-3 h-3" />
                  </button>
                  <input 
                    type="text" value={p.name} placeholder="Name"
                    onChange={(e) => updateParticipant('attendance', i, 'name', e.target.value)}
                    className="w-full bg-transparent border-b border-gray-200 text-sm py-1 outline-none focus:border-blue-400"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input 
                      type="text" value={p.dept} placeholder="Dept"
                      onChange={(e) => updateParticipant('attendance', i, 'dept', e.target.value)}
                      className="bg-transparent border-b border-gray-200 text-[10px] py-1 outline-none focus:border-blue-400"
                    />
                    <input 
                      type="email" value={p.email} placeholder="Email"
                      onChange={(e) => updateParticipant('attendance', i, 'email', e.target.value)}
                      className="bg-transparent border-b border-gray-200 text-[10px] py-1 outline-none focus:border-blue-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Alignments / Decisions */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Alignment / Decisions</label>
            <button 
              onClick={() => setMinutes(prev => ({ ...prev, alignments: [...prev.alignments, ""] }))}
              className="text-blue-600 hover:text-blue-700 text-[10px] font-bold flex items-center gap-1"
            >
              <Plus className="w-3 h-3" /> Add Decision
            </button>
          </div>
          <div className="space-y-2">
            {minutes.alignments.map((align, i) => (
              <div key={i} className="flex gap-2 items-center group">
                <input 
                  type="text" value={align} 
                  onChange={(e) => {
                    const newArr = [...minutes.alignments];
                    newArr[i] = e.target.value;
                    handleChange('alignments', newArr);
                  }}
                  className="flex-1 p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Decision statement..."
                />
                <button 
                  onClick={() => {
                    const newArr = [...minutes.alignments];
                    newArr.splice(i, 1);
                    handleChange('alignments', newArr);
                  }}
                  className="text-gray-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Next Steps */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Next Steps / OPLs</label>
            <button 
              onClick={() => setMinutes(prev => ({ ...prev, nextSteps: [...prev.nextSteps, { action: "", owner: "", date: "" }] }))}
              className="text-blue-600 hover:text-blue-700 text-[10px] font-bold flex items-center gap-1"
            >
              <Plus className="w-3 h-3" /> Add Step
            </button>
          </div>
          <div className="space-y-3">
            {minutes.nextSteps.map((step, i) => (
              <div key={i} className="flex gap-3 items-start p-4 bg-gray-50 rounded-2xl border border-gray-100 group">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input 
                    type="text" value={step.action} placeholder="Action item"
                    onChange={(e) => {
                      const newArr = [...minutes.nextSteps];
                      newArr[i] = { ...step, action: e.target.value };
                      handleChange('nextSteps', newArr);
                    }}
                    className="col-span-1 md:col-span-1 bg-transparent border-b border-gray-200 outline-none text-sm py-1 focus:border-blue-400"
                  />
                  <input 
                    type="text" value={step.owner} placeholder="Responsible"
                    onChange={(e) => {
                      const newArr = [...minutes.nextSteps];
                      newArr[i] = { ...step, owner: e.target.value };
                      handleChange('nextSteps', newArr);
                    }}
                    className="bg-transparent border-b border-gray-200 outline-none text-sm py-1 focus:border-blue-400"
                  />
                  <input 
                    type="date" value={step.date} 
                    onChange={(e) => {
                      const newArr = [...minutes.nextSteps];
                      newArr[i] = { ...step, date: e.target.value };
                      handleChange('nextSteps', newArr);
                    }}
                    className="bg-transparent border-b border-gray-200 outline-none text-sm py-1 focus:border-blue-400"
                  />
                </div>
                <button 
                  onClick={() => {
                    const newArr = [...minutes.nextSteps];
                    newArr.splice(i, 1);
                    handleChange('nextSteps', newArr);
                  }}
                  className="text-gray-300 hover:text-red-500 transition-colors p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
