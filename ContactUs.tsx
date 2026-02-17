
import React from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react';

const ContactUs: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div className="text-center">
        <h2 className="text-4xl font-black text-slate-800">Support Center</h2>
        <p className="text-slate-500 mt-3 text-lg">We are here to help you 24 hours a day, 7 days a week.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <ContactInfoCard 
            icon={<Phone className="text-emerald-500" />} 
            title="Phone Support" 
            detail="+880 1700 000000" 
            sub="Available 10 AM - 10 PM"
          />
          <ContactInfoCard 
            icon={<Mail className="text-indigo-500" />} 
            title="Email Address" 
            detail="support@kfvcredit.in" 
            sub="Avg. response time: 2 hours"
          />
          <ContactInfoCard 
            icon={<MessageCircle className="text-pink-500" />} 
            title="Live Chat" 
            detail="In-App Chatbot" 
            sub="Real-time assistance"
          />
          <ContactInfoCard 
            icon={<MapPin className="text-rose-500" />} 
            title="Headquarters" 
            detail="KFV Business Tower, Dhaka" 
            sub="Bangladesh"
          />
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Send us a message</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Subject</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white outline-none">
                    <option>Transaction Issue</option>
                    <option>Login Problem</option>
                    <option>Withdrawal Delay</option>
                    <option>Verification Request</option>
                    <option>Other Enquiry</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Urgency</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white outline-none">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High (Urgent)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Message Details</label>
                <textarea 
                  rows={5}
                  placeholder="Describe your issue in detail..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white outline-none"
                />
              </div>

              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-xl shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 transition-all">
                <Send size={20} />
                Submit Support Ticket
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-3xl p-10 text-white relative overflow-hidden">
        <div className="relative z-10 text-center space-y-4">
          <h3 className="text-3xl font-black">Join our community</h3>
          <p className="text-slate-400 max-w-xl mx-auto">Get exclusive updates on new features, bonuses, and maintenance schedules by following our social channels.</p>
          <div className="flex items-center justify-center gap-6 pt-4">
            <SocialIcon label="Facebook" color="bg-blue-600" />
            <SocialIcon label="Twitter" color="bg-sky-500" />
            <SocialIcon label="Telegram" color="bg-blue-500" />
            <SocialIcon label="WhatsApp" color="bg-emerald-500" />
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
      </div>
    </div>
  );
};

const ContactInfoCard = ({ icon, title, detail, sub }: { icon: React.ReactNode, title: string, detail: string, sub: string }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-start gap-4 hover:shadow-md transition-shadow">
    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 shrink-0">
      {icon}
    </div>
    <div>
      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">{title}</h4>
      <p className="text-lg font-black text-slate-800">{detail}</p>
      <p className="text-xs text-slate-500 mt-0.5">{sub}</p>
    </div>
  </div>
);

const SocialIcon = ({ label, color }: { label: string, color: string }) => (
  <button className={`px-6 py-2.5 rounded-xl font-bold text-sm ${color} hover:scale-105 transition-transform`}>
    {label}
  </button>
);

export default ContactUs;
