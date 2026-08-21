import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  Share2,
  Copy,
  Check,
  MessageCircle,
  Smartphone,
  Facebook,
  Twitter,
  Linkedin
} from 'lucide-react';

interface SocialShareBarProps {
  title: string;
  url?: string;
  description?: string;
  mediaUrl?: string;
  className?: string;
}

export const SocialShareBar: React.FC<SocialShareBarProps> = ({
  title,
  url,
  description,
  className = ''
}) => {
  const { showToast } = useStore();
  const [copied, setCopied] = useState(false);

  const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : 'https://www.braveboldliving.com');
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedText = encodeURIComponent(title + ' — Read on Brave Bold Living: ' + shareUrl);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      showToast('Link copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const shareChannels = [
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      href: 'https://api.whatsapp.com/send?text=' + encodedText,
      color: 'hover:bg-emerald-500 hover:text-white text-emerald-700 bg-emerald-50 border-emerald-200'
    },
    {
      name: 'Text SMS',
      icon: Smartphone,
      href: 'sms:?&body=' + encodedText,
      color: 'hover:bg-blue-600 hover:text-white text-blue-700 bg-blue-50 border-blue-200'
    },
    {
      name: 'Facebook',
      icon: Facebook,
      href: 'https://www.facebook.com/sharer/sharer.php?u=' + encodedUrl,
      color: 'hover:bg-[#1877F2] hover:text-white text-[#1877F2] bg-blue-50 border-blue-200'
    },
    {
      name: 'X (Twitter)',
      icon: Twitter,
      href: 'https://twitter.com/intent/tweet?text=' + encodedTitle + '&url=' + encodedUrl,
      color: 'hover:bg-stone-900 hover:text-white text-stone-800 bg-stone-100 border-stone-200'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodedUrl,
      color: 'hover:bg-[#0A66C2] hover:text-white text-[#0A66C2] bg-sky-50 border-sky-200'
    }
  ];

  return (
    <div className={'p-4 bg-stone-50/80 rounded-2xl border border-stone-200/80 space-y-3 ' + className}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-bold text-stone-700 uppercase tracking-wider">
          <Share2 className="w-3.5 h-3.5 text-brave-700" />
          <span>Share With Someone Who Needs Encouragement</span>
        </div>

        <button
          onClick={handleCopyLink}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-stone-200 text-stone-700 hover:text-brave-900 text-xs font-bold shadow-sm transition-all hover:scale-105"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied!' : 'Copy Link'}</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {shareChannels.map(ch => {
          const Icon = ch.icon;
          return (
            <a
              key={ch.name}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              className={'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all hover:scale-105 shadow-sm ' + ch.color}
              title={'Share on ' + ch.name}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{ch.name}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
};
