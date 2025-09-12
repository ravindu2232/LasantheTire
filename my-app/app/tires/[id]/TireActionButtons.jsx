// app/tires/[id]/TireActionButtons.jsx
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function TireActionButtons({ tire }) {
  const router = useRouter();
  const { brand, model, size, stock } = tire;
  const [showShare, setShowShare] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const handleContact = () => {
    if (stock > 0) {
      alert(`Contact us for a quote on ${brand} ${model} (${size})`);
    }
  };

  const handleGoBack = () => {
    router.back();
  };

  const getShareData = () => {
    const currentUrl = window.location.href;
    const shareText = `Check out this tire: ${brand} ${model} (${size}) - Available now!`;
    return { url: currentUrl, text: shareText };
  };

  const handleShare = async (platform) => {
    const { url, text } = getShareData();
    
    switch (platform) {
      case 'whatsapp':
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`;
        window.open(whatsappUrl, '_blank');
        break;
        
      case 'telegram':
        const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
        window.open(telegramUrl, '_blank');
        break;
        
      case 'messenger':
        const messengerUrl = `https://www.facebook.com/dialog/send?link=${encodeURIComponent(url)}&app_id=YOUR_APP_ID&redirect_uri=${encodeURIComponent(url)}`;
        window.open(messengerUrl, '_blank');
        break;
        
      case 'native':
        if (navigator.share) {
          try {
            await navigator.share({
              title: `${brand} ${model}`,
              text: text,
              url: url,
            });
          } catch (error) {
            console.log('Error sharing:', error);
          }
        }
        break;
        
      case 'copy':
        try {
          await navigator.clipboard.writeText(url);
          setCopySuccess(true);
          setTimeout(() => setCopySuccess(false), 2000);
        } catch (error) {
          console.log('Error copying to clipboard:', error);
        }
        break;
        
      default:
        break;
    }
  };

  return (
    <div className="mt-8 space-y-4">
      {/* Share Section */}
      <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
            Share This Tire
          </h4>
          <button
            onClick={() => setShowShare(!showShare)}
            className="text-blue-600 hover:text-blue-700 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path>
            </svg>
          </button>
        </div>
        
        {showShare && (
          <div className="grid grid-cols-2 gap-3">
            {/* WhatsApp */}
            <button
              onClick={() => handleShare('whatsapp')}
              className="flex items-center justify-center p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              title="Share on WhatsApp"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.515"/>
              </svg>
              <span className="text-sm font-medium">WhatsApp</span>
            </button>

            {/* Telegram */}
            <button
              onClick={() => handleShare('telegram')}
              className="flex items-center justify-center p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              title="Share on Telegram"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              <span className="text-sm font-medium">Telegram</span>
            </button>

            {/* Native Share (Mobile) */}
            {navigator.share && (
              <button
                onClick={() => handleShare('native')}
                className="flex items-center justify-center p-3 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
                title="Share via apps"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path>
                </svg>
                <span className="text-sm font-medium">Share</span>
              </button>
            )}

            {/* Copy Link */}
            <button
              onClick={() => handleShare('copy')}
              className={`flex items-center justify-center p-3 rounded-lg transition-colors ${
                copySuccess 
                  ? 'bg-green-500 text-white' 
                  : 'bg-slate-600 text-white hover:bg-slate-700'
              }`}
              title="Copy Link"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
              </svg>
              <span className="text-sm font-medium">
                {copySuccess ? 'Copied!' : 'Copy Link'}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Main Action Buttons */}
      <button 
        className={`w-full py-3 px-6 rounded-xl font-semibold text-lg transition-all ${
          stock > 0 
            ? 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2' 
            : 'bg-slate-200 text-slate-500 cursor-not-allowed'
        }`}
        disabled={stock === 0}
        onClick={handleContact}
      >
        {stock > 0 ? 'Get Quote' : 'Out of Stock'}
      </button>
      
      <button 
        className="w-full py-3 px-6 rounded-xl font-semibold text-lg border-2 border-blue-600 text-blue-600 hover:bg-blue-50 transition-all"
        onClick={handleGoBack}
      >
        Back to Listings
      </button>
    </div>
  );
}