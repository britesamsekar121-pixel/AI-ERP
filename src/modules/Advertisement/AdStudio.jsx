import { useState } from 'react';
import { Sparkles, Send, Megaphone, CheckCircle, Globe, Palette, Edit3 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Toast } from '../../components/UI';

const AD_LANGUAGES = [
  { code: 'English', label: 'English' },
  { code: 'Tamil', label: 'Tamil (தமிழ்)' },
  { code: 'Hindi', label: 'Hindi (हिंदी)' },
  { code: 'Telugu', label: 'Telugu (తెలుగు)' },
];

const AD_STYLES = [
  { id: 'festive', label: 'Festive Celebration', badge: 'bg-orange-100 text-orange-700' },
  { id: 'social', label: 'Social Media Viral', badge: 'bg-purple-100 text-purple-700' },
  { id: 'heritage', label: 'Luxury & Heritage', badge: 'bg-blue-100 text-blue-700' },
  { id: 'whatsapp', label: 'WhatsApp Direct Promo', badge: 'bg-green-100 text-green-700' },
];

const buildAdTemplate = ({ productName, description, targetAudience, language, style, price }) => {
  const templates = {
    English: {
      festive: `Celebrate this season with authentic ${productName}! Handcrafted by rural artisans (${description}). Perfect for ${targetAudience}. Special cluster price: ₹${price}. Order direct and support traditional craftsmanship! #RuralArtisans #HandmadeIndia`,
      social: `Meet the ${productName} — crafted with heritage skill & eco-friendly care! ${description}. Designed for ${targetAudience}. Grab yours directly from the maker at just ₹${price}. Tap to order! #ShopLocal #Craftsmanship`,
      heritage: `Timeless Heritage: ${productName}. ${description}. Curated exclusively for ${targetAudience} who value authentic Indian artistry. Direct from our cluster workshop — ₹${price}. #HeritageCraft #ArtisanMade`,
      whatsapp: `Namaste! Fresh batch of *${productName}* is ready at our workshop! ${description} Ideal for ${targetAudience}. Direct Price: *₹${price}* (No middlemen!). Reply YES to reserve yours today.`,
    },
    Tamil: {
      festive: `பண்டிகை சிறப்பு விற்பனை! கைவினைஞர்களால் உருவாக்கப்பட்ட ${productName} (₹${price}). ${description}. ${targetAudience} அனைவருக்கும் ஏற்றது. இடைத்தரகர்கள் இன்றி நேரடியாக வாங்குங்கள்! #கைவினைப்பொருள்`,
      social: `நமது கிராமிய கைவினைப் பெருமை: ${productName}! ${description}. விலை: ₹${price} மட்டுமே. ${targetAudience} உடனே ஆர்டர் செய்யுங்கள்!`,
      heritage: `பாரம்பரிய கலைநயம் மிக்க ${productName}. ${description}. ${targetAudience} க்கான சிறப்புப் படைப்பு — ₹${price}.`,
      whatsapp: `வணக்கம்! புதிய ${productName} தற்போது விற்பனைக்கு தயார்! விலை: ₹${price}. ${description}. நேரடி ஆர்டருக்கு உடனே தொடர்பு கொள்ளவும்.`,
    },
    Hindi: {
      festive: `त्योहार की खुशियां बढ़ाएं असली ${productName} के साथ! ग्रामीण कारीगरों द्वारा हस्तनिर्मित (${description})। ${targetAudience} के लिए बेहतरीन। कीमत मात्र ₹${price}। सीधे कारीगर से खरीदें! #हस्तशिल्प`,
      social: `देखिए शानदार ${productName}! ${description}। ${targetAudience} की पहली पसंद। डायरेक्ट कीमत: ₹${price}। अभी ऑर्डर करें!`,
      heritage: `भारत की पारंपरिक विरासत: ${productName}। ${description}। ${targetAudience} के लिए विशेष रूप से निर्मित — ₹${price}।`,
      whatsapp: `नमस्ते! हमारा नया *${productName}* तैयार है! कीमत: *₹${price}*। ${description}। ऑर्डर करने के लिए अभी संदेश भेजें।`,
    },
    Telugu: {
      festive: `పండుగ ప్రత్యేక ఆఫర్! గ్రామీణ కళాకారులు తయారు చేసిన ${productName} (₹${price}). ${description}. ${targetAudience} కోసం ప్రత్యేకం. మధ్యవర్తులు లేకుండా నేరుగా కొనుగోలు చేయండి!`,
      social: `అసలైన హస్తకళ: ${productName}! ${description}. ధర కేవలం ₹${price}. ${targetAudience} ఇప్పుడే ఆర్డర్ చేయండి!`,
      heritage: `సంప్రదాయ కళాత్మకతతో ${productName}. ${description}. ${targetAudience} కోసం ప్రత్యేకంగా — ₹${price}.`,
      whatsapp: `నమస్కారం! కొత్త ${productName} అందుబాటులో ఉంది. ధర: ₹${price}. ${description}. నేరుగా ఆర్డర్ చేయడానికి మమ్మల్ని సంప్రదించండి.`,
    },
  };

  return (templates[language] && templates[language][style]) || templates.English.social;
};

export default function AdStudio() {
  const { products, publishedAds, publishAd } = useApp();
  const { user } = useAuth();
  const myProducts = products.filter(p => p.artisanId === user?.id || p.artisan === user?.name);
  const selectableProducts = myProducts.length > 0 ? myProducts : products;

  const [selectedProductId, setSelectedProductId] = useState(selectableProducts[0]?.id || '');
  const activeProduct = selectableProducts.find(p => String(p.id) === String(selectedProductId)) || selectableProducts[0];

  const [productName, setProductName] = useState(activeProduct?.name || '');
  const [description, setDescription] = useState(activeProduct?.description || '');
  const [targetAudience, setTargetAudience] = useState('Eco-conscious home & gift buyers across India');
  const [language, setLanguage] = useState('English');
  const [style, setStyle] = useState('festive');
  const [adText, setAdText] = useState('');
  const [generating, setGenerating] = useState(false);
  const [toast, setToast] = useState(null);

  const handleProductChange = (id) => {
    setSelectedProductId(id);
    const prod = selectableProducts.find(p => String(p.id) === String(id));
    if (prod) {
      setProductName(prod.name);
      setDescription(prod.description);
    }
  };

  const handleGenerate = async () => {
    if (!productName.trim() || !description.trim()) {
      setToast({ msg: 'Please select a product and enter product details.', type: 'error' });
      return;
    }
    setGenerating(true);
    await new Promise(r => setTimeout(r, 600));
    const generated = buildAdTemplate({
      productName,
      description,
      targetAudience,
      language,
      style,
      price: activeProduct?.price || 999,
    });
    setAdText(generated);
    setGenerating(false);
    setToast({ msg: 'AI Advertisement generated! You can edit before publishing.', type: 'success' });
  };

  const handlePublish = () => {
    if (!adText.trim()) {
      setToast({ msg: 'Generate an advertisement first before publishing.', type: 'warning' });
      return;
    }
    publishAd({
      productId: activeProduct?.id,
      productName,
      image: activeProduct?.image,
      price: activeProduct?.price,
      language,
      style,
      targetAudience,
      adText,
      artisan: user?.name || 'Artisan',
    });
    setToast({ msg: 'Advertisement published to Marketplace & Campaign History!', type: 'success' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Sparkles size={22} className="text-purple-600" /> AI Advertisement Studio
          </h2>
          <p className="text-sm text-gray-500">Generate multilingual promotional campaigns in seconds using template-ready AI architecture.</p>
        </div>
        <span className="badge bg-purple-100 text-purple-700 px-3 py-1">AI Template Engine (API-Ready)</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left: Configuration Form */}
        <div className="card space-y-4">
          <h3 className="font-semibold text-gray-800">1. Configure Campaign</h3>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Product</label>
            <select
              className="input-field"
              value={selectedProductId}
              onChange={e => handleProductChange(e.target.value)}
            >
              {selectableProducts.map(p => (
                <option key={p.id} value={p.id}>{p.name} — ₹{p.price}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
            <input
              className="input-field"
              value={productName}
              onChange={e => setProductName(e.target.value)}
              placeholder="Enter product name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Details</label>
            <textarea
              className="input-field resize-none"
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Key materials, craft story, dimensions..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
            <input
              className="input-field"
              value={targetAudience}
              onChange={e => setTargetAudience(e.target.value)}
              placeholder="e.g. Urban gift buyers, Festival shoppers"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Globe size={14} className="text-purple-600" /> Advertisement Language
              </label>
              <select className="input-field" value={language} onChange={e => setLanguage(e.target.value)}>
                {AD_LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Palette size={14} className="text-purple-600" /> Advertisement Style
              </label>
              <select className="input-field" value={style} onChange={e => setStyle(e.target.value)}>
                {AD_STYLES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={generating}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2"
          >
            {generating ? (
              <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Generating Advertisement...</>
            ) : (
              <><Sparkles size={18} /> Generate Advertisement</>
            )}
          </button>
        </div>

        {/* Right: Preview & Publish */}
        <div className="space-y-4">
          <div className="card space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">2. Advertisement Preview</h3>
              <span className={`badge ${AD_STYLES.find(s => s.id === style)?.badge}`}>
                {AD_STYLES.find(s => s.id === style)?.label} · {language}
              </span>
            </div>

            {activeProduct && (
              <div className="rounded-2xl overflow-hidden border border-gray-100 bg-gradient-to-br from-purple-50 to-blue-50">
                <div className="relative h-48">
                  <img
                    src={activeProduct.image}
                    alt={productName}
                    className="w-full h-full object-cover"
                    onError={e => { e.target.src = 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80'; }}
                  />
                  <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-purple-700 shadow">
                    ₹{activeProduct.price?.toLocaleString()} · Direct from Artisan
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-bold text-gray-900">{productName || activeProduct.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Target: {targetAudience}</p>
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Edit3 size={14} className="text-gray-400" /> Advertisement Text (Editable)
              </label>
              <textarea
                className="input-field resize-none"
                rows={5}
                value={adText}
                onChange={e => setAdText(e.target.value)}
                placeholder="Click 'Generate Advertisement' to create AI promotional copy here..."
              />
            </div>

            <button
              type="button"
              onClick={handlePublish}
              className="btn-success w-full py-3 flex items-center justify-center gap-2"
            >
              <Send size={18} /> Publish Advertisement
            </button>
          </div>
        </div>
      </div>

      {/* Published Campaigns */}
      {publishedAds.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Megaphone size={18} className="text-green-600" /> Published Campaigns ({publishedAds.length})
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {publishedAds.map(ad => (
              <div key={ad.id} className="p-4 rounded-xl border border-gray-100 bg-gray-50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm text-gray-800">{ad.productName}</span>
                  <span className="badge bg-green-100 text-green-700 flex items-center gap-1">
                    <CheckCircle size={12} /> Published
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{ad.adText}</p>
                <p className="text-xs text-gray-400">{ad.language} · {ad.style} · {ad.publishedAt}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
