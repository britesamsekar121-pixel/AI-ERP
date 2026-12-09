import { useState, useRef } from 'react';
import { Mic, MicOff, Send, Volume2, Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

const LANGUAGES = [
  { code: 'en', label: 'English', name: 'English' },
  { code: 'ta', label: 'தமிழ்', name: 'Tamil' },
  { code: 'hi', label: 'हिंदी', name: 'Hindi' },
  { code: 'te', label: 'తెలుగు', name: 'Telugu' },
];

const SAMPLE_COMMANDS = [
  'Show my orders',
  'Check inventory',
  'Add a new product',
  "Show today's sales",
  'View career opportunities',
  'Check market alerts',
];

export default function VoiceAssistant() {
  const { orders, inventory, alerts } = useApp();
  const { user } = useAuth();
  const [lang, setLang] = useState('en');
  const [listening, setListening] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am your RuralERP Multilingual Voice Assistant. Ask me about orders, inventory, adding products, sales, career opportunities, or market alerts.',
    },
  ]);
  const recognitionRef = useRef(null);

  const myOrders = user?.role === 'artisan'
    ? orders.filter(o => o.artisanId === user.id || o.artisan === user.name)
    : orders;
  const lowItems = inventory.filter(i => i.status !== 'Good');
  const totalSales = myOrders.reduce((s, o) => s + o.amount, 0);

  const buildLiveResponses = () => ({
    'show my orders': {
      en: `You have ${myOrders.length} orders. ${myOrders.filter(o => o.status === 'Pending').length} pending, ${myOrders.filter(o => o.status === 'In Production').length} in production, and ${myOrders.filter(o => o.status === 'Delivered').length} delivered.`,
      ta: `உங்களுக்கு ${myOrders.length} ஆர்டர்கள் உள்ளன. ${myOrders.filter(o => o.status === 'Pending').length} நிலுவையில், ${myOrders.filter(o => o.status === 'In Production').length} உற்பத்தியில், ${myOrders.filter(o => o.status === 'Delivered').length} வழங்கப்பட்டது.`,
      hi: `आपके ${myOrders.length} ऑर्डर हैं। ${myOrders.filter(o => o.status === 'Pending').length} लंबित, ${myOrders.filter(o => o.status === 'In Production').length} उत्पादन में, और ${myOrders.filter(o => o.status === 'Delivered').length} डिलीवर हुए हैं।`,
      te: `మీకు ${myOrders.length} ఆర్డర్లు ఉన్నాయి. ${myOrders.filter(o => o.status === 'Pending').length} పెండింగ్, ${myOrders.filter(o => o.status === 'In Production').length} ఉత్పత్తిలో, ${myOrders.filter(o => o.status === 'Delivered').length} డెలివరీ అయ్యాయి.`,
    },
    'check inventory': {
      en: lowItems.length > 0
        ? `Inventory alert: ${lowItems.map(i => `${i.material} (${i.quantity} ${i.unit} - ${i.status})`).join(', ')}.`
        : 'All raw materials are at healthy stock levels.',
      ta: lowItems.length > 0
        ? `சரக்கு எச்சரிக்கை: ${lowItems[0].material} குறைவாக உள்ளது (${lowItems[0].quantity} ${lowItems[0].unit} மட்டுமே).`
        : 'அனைத்து மூலப்பொருட்களும் போதுமான அளவில் உள்ளன.',
      hi: lowItems.length > 0
        ? `इन्वेंटरी अलर्ट: ${lowItems[0].material} कम है (${lowItems[0].quantity} ${lowItems[0].unit} शेष)।`
        : 'सभी कच्चे माल का स्टॉक पर्याप्त है।',
      te: lowItems.length > 0
        ? `ఇన్వెంటరీ హెచ్చరిక: ${lowItems[0].material} తక్కువగా ఉంది (${lowItems[0].quantity} ${lowItems[0].unit} మాత్రమే).`
        : 'అన్ని ముడి పదార్థాలు తగినంతగా ఉన్నాయి.',
    },
    'add a new product': {
      en: 'To add a new product, open "My Products" from the sidebar and click "+ Add Product". Fill in name, category, price, and stock.',
      ta: 'புதிய தயாரிப்பு சேர்க்க, பக்கவாட்டு மெனுவில் "My Products" சென்று "+ Add Product" பொத்தானை அழுத்தவும்.',
      hi: 'नया उत्पाद जोड़ने के लिए, साइडबार से "My Products" खोलें और "+ Add Product" पर क्लिक करें।',
      te: 'కొత్త ఉత్పత్తిని జోడించడానికి, సైడ్‌బార్ నుండి "My Products" తెరిచి "+ Add Product" క్లిక్ చేయండి.',
    },
    "show today's sales": {
      en: `Total recorded sales across ${myOrders.length} orders: ₹${totalSales.toLocaleString()}.`,
      ta: `${myOrders.length} ஆர்டர்களின் மொத்த விற்பனை: ₹${totalSales.toLocaleString()}.`,
      hi: `${myOrders.length} ऑर्डर से कुल बिक्री: ₹${totalSales.toLocaleString()}।`,
      te: `${myOrders.length} ఆర్డర్ల మొత్తం అమ్మకాలు: ₹${totalSales.toLocaleString()}.`,
    },
    'view career opportunities': {
      en: '6 matched opportunities available! Top match: Wood Craft Exhibition 2024 (95% match) & PM Vishwakarma Toolkit Grant (94% match).',
      ta: '6 வாய்ப்புகள் உள்ளன! சிறந்த பொருத்தம்: மர கலை கண்காட்சி 2024 (95%) மற்றும் கைவினைஞர் மேம்பாட்டுத் திட்டம்.',
      hi: '6 अवसर उपलब्ध हैं! शीर्ष मिलान: वुड क्राफ्ट प्रदर्शनी 2024 (95%) और पीएम विश्वकर्मा टूलकिट अनुदान।',
      te: '6 అవకాశాలు అందుబాటులో ఉన్నాయి! అత్యుత్తమ సరిపోలిక: వుడ్ క्राफ्ट ఎగ్జిబిషన్ 2024 (95%).',
    },
    'check market alerts': {
      en: `There are ${alerts.length} simulated intelligence alerts: Teak wood prices up 25%, Pongal demand surge, and Rain alert in Thanjavur.`,
      ta: `${alerts.length} சந்தை எச்சரிக்கைகள் உள்ளன: தேக்கு மர விலை 25% உயர்வு, பொங்கல் தேவை உயர்வு மற்றும் தஞ்சாவூர் மழை எச்சரிக்கை.`,
      hi: `${alerts.length} बाजार अलर्ट हैं: सागौन की लकड़ी 25% महंगी, पोंगल मांग में वृद्धि और तंजावुर में बारिश की चेतावनी।`,
      te: `${alerts.length} మార్కెట్ హెచ్చరికలు ఉన్నాయి: టేకు కలప ధర 25% పెరిగింది, పొంగల్ డిమాండ్ మరియు వర్ష సూచన.`,
    },
  });

  const addMessage = (role, text) => setMessages(prev => [...prev, { role, text }]);

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = lang === 'ta' ? 'ta-IN' : lang === 'hi' ? 'hi-IN' : lang === 'te' ? 'te-IN' : 'en-IN';
      window.speechSynthesis.speak(utt);
    }
  };

  const processCommand = (cmd) => {
    const lower = cmd.toLowerCase().trim();
    const responses = buildLiveResponses();
    const key = Object.keys(responses).find(k => lower.includes(k) || (k.includes('sales') && lower.includes('sales')) || (k.includes('order') && lower.includes('order')) || (k.includes('inventory') && lower.includes('inventory')));
    const response = key
      ? responses[key][lang]
      : `I understood "${cmd}". Try one of the sample commands below such as "Show my orders" or "Check inventory".`;

    setTimeout(() => {
      addMessage('assistant', response);
      speakText(response);
    }, 350);
  };

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      addMessage('assistant', 'Browser speech recognition is unavailable here. Please use the text input or tap a sample command below.');
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SR();
    recognition.lang = lang === 'ta' ? 'ta-IN' : lang === 'hi' ? 'hi-IN' : lang === 'te' ? 'te-IN' : 'en-IN';
    recognition.onstart = () => setListening(true);
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      addMessage('user', transcript);
      processCommand(transcript);
    };
    recognition.onerror = () => addMessage('assistant', 'Could not capture audio. Please try again or type your command below.');
    recognition.onend = () => setListening(false);
    recognition.start();
    recognitionRef.current = recognition;
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    addMessage('user', input);
    processCommand(input);
    setInput('');
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-gray-800">Multilingual Voice Assistant</h2>
        <div className="flex items-center gap-2">
          <Globe size={16} className="text-gray-400" />
          <select className="input-field w-44 py-2" value={lang} onChange={e => setLang(e.target.value)}>
            {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.label} ({l.name})</option>)}
          </select>
        </div>
      </div>

      {/* Chat Window */}
      <div className="card p-0 overflow-hidden">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Mic size={20} className="text-white" />
          </div>
          <div>
            <p className="text-white font-semibold">ERP Voice Assistant</p>
            <p className="text-white/80 text-xs">Active Language: {LANGUAGES.find(l => l.code === lang)?.name}</p>
          </div>
          <div className={`ml-auto w-2.5 h-2.5 rounded-full ${listening ? 'bg-red-400 animate-pulse' : 'bg-green-400'}`} />
        </div>

        <div className="h-80 overflow-y-auto p-4 space-y-3 bg-gray-50">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-purple-600 text-white rounded-br-sm' : 'bg-white text-gray-800 shadow-sm rounded-bl-sm'}`}>
                <p>{m.text}</p>
                {m.role === 'assistant' && (
                  <button
                    type="button"
                    onClick={() => speakText(m.text)}
                    className="mt-1.5 inline-flex items-center gap-1 text-xs text-purple-600 hover:underline"
                  >
                    <Volume2 size={12} /> Listen
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-white border-t border-gray-100">
          <div className="flex gap-2">
            <input
              className="input-field flex-1"
              placeholder="Type a command or click the mic..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} className="btn-primary px-4 py-2.5" aria-label="Send command">
              <Send size={18} />
            </button>
            <button
              onClick={listening ? stopListening : startListening}
              className={`px-4 py-2.5 rounded-xl transition-all ${listening ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse' : 'bg-purple-100 hover:bg-purple-200 text-purple-700'}`}
              aria-label="Toggle voice recognition"
            >
              {listening ? <MicOff size={18} /> : <Mic size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Sample Commands */}
      <div className="card">
        <h3 className="font-semibold text-gray-800 mb-3">Sample Voice Commands</h3>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_COMMANDS.map(cmd => (
            <button
              key={cmd}
              onClick={() => { addMessage('user', cmd); processCommand(cmd); }}
              className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg text-sm hover:bg-purple-100 transition-colors border border-purple-100"
            >
              "{cmd}"
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
