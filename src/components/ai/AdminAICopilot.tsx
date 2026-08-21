import React, { useState } from 'react';
import { AIService } from '../../services/aiService';
import { StorageService } from '../../services/storage';
import { Sparkles, Bot, Key, CheckCircle2, Copy, RefreshCw, Send, FileText, Mail, Shield } from 'lucide-react';

interface AdminAICopilotProps {
  onInsertContent?: (text: string) => void;
}

export const AdminAICopilot: React.FC<AdminAICopilotProps> = ({ onInsertContent }) => {
  const [activeTab, setActiveTab] = useState<'blog' | 'crm' | 'grant' | 'settings'>('blog');
  const [apiKey, setApiKey] = useState(() => StorageService.getApiKey());
  const [keySaved, setKeySaved] = useState(false);

  // Blog Tab State
  const [blogTopic, setBlogTopic] = useState('');
  const [generatedBlog, setGeneratedBlog] = useState('');
  const [isGeneratingBlog, setIsGeneratingBlog] = useState(false);

  // CRM Reply State
  const [recipientName, setRecipientName] = useState('Sarah Jenkins');
  const [inquirySubject, setInquirySubject] = useState('Crohn’s Support and Brave Box Inquiry');
  const [inquiryMessage, setInquiryMessage] = useState('My daughter was just diagnosed with Crohn’s disease and is having a difficult time. How can we request a Brave Box and join your support circles?');
  const [generatedReply, setGeneratedReply] = useState('');
  const [isGeneratingReply, setIsGeneratingReply] = useState(false);

  // Grant State
  const [sponsorName, setSponsorName] = useState('Hope Health Foundation');
  const [grantFocus, setGrantFocus] = useState('Brave Boxes™ Care Packages for Pediatric GI Patients');
  const [generatedGrant, setGeneratedGrant] = useState('');
  const [isGeneratingGrant, setIsGeneratingGrant] = useState(false);

  const handleSaveKey = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.setApiKey(apiKey.trim());
    setKeySaved(true);
    setTimeout(() => setKeySaved(false), 3000);
  };

  const handleGenerateBlog = async () => {
    if (!blogTopic.trim()) return;
    setIsGeneratingBlog(true);
    try {
      const result = await AIService.generateAdminContent('draft_blog', { topic: blogTopic });
      setGeneratedBlog(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingBlog(false);
    }
  };

  const handleGenerateReply = async () => {
    setIsGeneratingReply(true);
    try {
      const result = await AIService.generateAdminContent('crm_reply', {
        name: recipientName,
        subject: inquirySubject,
        message: inquiryMessage,
        category: 'foundation'
      });
      setGeneratedReply(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingReply(false);
    }
  };

  const handleGenerateGrant = async () => {
    setIsGeneratingGrant(true);
    try {
      const result = await AIService.generateAdminContent('grant_proposal', {
        sponsorName,
        focusArea: grantFocus
      });
      setGeneratedGrant(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingGrant(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-md border border-stone-200 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-stone-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brave-700 via-amber-600 to-purple-600 flex items-center justify-center text-white shadow">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
              <span>Brave AI Co-Pilot</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 font-bold border border-purple-200">
                Admin Suite
              </span>
            </h3>
            <p className="text-xs text-stone-500">
              Deeply integrated content creation, CRM email replies & grant drafter
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 p-1 bg-stone-100 rounded-2xl text-xs font-bold">
        <button
          onClick={() => setActiveTab('blog')}
          className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'blog' ? 'bg-white text-brave-800 shadow-sm' : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Article Drafter</span>
        </button>
        <button
          onClick={() => setActiveTab('crm')}
          className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'crm' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Mail className="w-3.5 h-3.5" />
          <span>CRM Reply Crafter</span>
        </button>
        <button
          onClick={() => setActiveTab('grant')}
          className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'grant' ? 'bg-white text-emerald-800 shadow-sm' : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          <span>Grant & Proposal Drafter</span>
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'settings' ? 'bg-white text-amber-800 shadow-sm' : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Key className="w-3.5 h-3.5" />
          <span>API Key</span>
        </button>
      </div>

      {/* Tab 1: Blog Drafter */}
      {activeTab === 'blog' && (
        <div className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="block font-semibold text-stone-700">Article Topic or Scripture Prompt</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. Finding peace while waiting for medical test results (Lamentations 3:25)"
                value={blogTopic}
                onChange={e => setBlogTopic(e.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
              />
              <button
                onClick={handleGenerateBlog}
                disabled={isGeneratingBlog || !blogTopic.trim()}
                className="px-5 py-2.5 bg-brave-700 hover:bg-brave-800 text-white font-bold rounded-xl flex items-center gap-1.5 disabled:opacity-50 transition-colors shrink-0"
              >
                {isGeneratingBlog ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>Generate Draft</span>
              </button>
            </div>
          </div>

          {generatedBlog && (
            <div className="space-y-2 p-4 bg-stone-50 rounded-2xl border border-stone-200">
              <div className="flex items-center justify-between text-stone-700 font-bold pb-2 border-b border-stone-200">
                <span>AI-Generated Article Draft:</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generatedBlog);
                    }}
                    className="flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-stone-100 rounded-lg border border-stone-200 text-stone-700"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </button>
                  {onInsertContent && (
                    <button
                      onClick={() => onInsertContent(generatedBlog)}
                      className="px-2.5 py-1 bg-brave-700 hover:bg-brave-800 text-white rounded-lg"
                    >
                      Insert into Editor
                    </button>
                  )}
                </div>
              </div>
              <pre className="text-[11px] whitespace-pre-wrap font-sans text-stone-800 max-h-60 overflow-y-auto leading-relaxed">
                {generatedBlog}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: CRM Reply Crafter */}
      {activeTab === 'crm' && (
        <div className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-stone-700 mb-1">Inquirer Name</label>
              <input
                type="text"
                value={recipientName}
                onChange={e => setRecipientName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-stone-700 mb-1">Subject</label>
              <input
                type="text"
                value={inquirySubject}
                onChange={e => setInquirySubject(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-stone-700 mb-1">Inquiry Message</label>
            <textarea
              rows={2}
              value={inquiryMessage}
              onChange={e => setInquiryMessage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
            />
          </div>

          <button
            onClick={handleGenerateReply}
            disabled={isGeneratingReply}
            className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl flex items-center gap-1.5 transition-colors"
          >
            {isGeneratingReply ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-400" />}
            <span>Craft Empathetic Email Reply</span>
          </button>

          {generatedReply && (
            <div className="space-y-2 p-4 bg-stone-50 rounded-2xl border border-stone-200">
              <div className="flex items-center justify-between text-stone-700 font-bold pb-2 border-b border-stone-200">
                <span>Personalized Response Draft:</span>
                <button
                  onClick={() => navigator.clipboard.writeText(generatedReply)}
                  className="flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-stone-100 rounded-lg border border-stone-200 text-stone-700"
                >
                  <Copy className="w-3 h-3" />
                  <span>Copy to Clipboard</span>
                </button>
              </div>
              <pre className="text-[11px] whitespace-pre-wrap font-sans text-stone-800 max-h-60 overflow-y-auto leading-relaxed">
                {generatedReply}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Grant & Proposal Drafter */}
      {activeTab === 'grant' && (
        <div className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-stone-700 mb-1">Sponsor / Foundation Name</label>
              <input
                type="text"
                value={sponsorName}
                onChange={e => setSponsorName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-stone-700 mb-1">Funding / Initiative Focus</label>
              <input
                type="text"
                value={grantFocus}
                onChange={e => setGrantFocus(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            onClick={handleGenerateGrant}
            disabled={isGeneratingGrant}
            className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl flex items-center gap-1.5 transition-colors"
          >
            {isGeneratingGrant ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-emerald-300" />}
            <span>Draft Foundation Proposal Letter</span>
          </button>

          {generatedGrant && (
            <div className="space-y-2 p-4 bg-stone-50 rounded-2xl border border-stone-200">
              <div className="flex items-center justify-between text-stone-700 font-bold pb-2 border-b border-stone-200">
                <span>Formal Sponsorship Proposal:</span>
                <button
                  onClick={() => navigator.clipboard.writeText(generatedGrant)}
                  className="flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-stone-100 rounded-lg border border-stone-200 text-stone-700"
                >
                  <Copy className="w-3 h-3" />
                  <span>Copy Proposal</span>
                </button>
              </div>
              <pre className="text-[11px] whitespace-pre-wrap font-sans text-stone-800 max-h-60 overflow-y-auto leading-relaxed">
                {generatedGrant}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Tab 4: API Key Config */}
      {activeTab === 'settings' && (
        <form onSubmit={handleSaveKey} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-stone-700 mb-1">Google Gemini API Key (Optional)</label>
            <p className="text-[11px] text-stone-500 mb-2">
              Adding your key connects directly to Google Gemini 1.5. If blank, the system automatically uses our built-in offline knowledge & heuristic engine.
            </p>
            <input
              type="password"
              placeholder="AIzaSy..."
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 font-mono text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl flex items-center gap-2"
          >
            <Key className="w-3.5 h-3.5 text-amber-400" />
            <span>Save API Configuration</span>
          </button>

          {keySaved && (
            <div className="text-emerald-700 font-semibold flex items-center gap-1.5 text-xs pt-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>API key configuration saved successfully!</span>
            </div>
          )}
        </form>
      )}
    </div>
  );
};
