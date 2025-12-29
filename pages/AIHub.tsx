
import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, Image as ImageIcon, Video, Mic, Search, MapPin, 
  Loader2, Play, Download, Send, Globe, BrainCircuit 
} from 'lucide-react';
import { geminiService, encodeAudio, decodeAudio, decodeAudioData } from '../services/geminiService';
import { LiveServerMessage } from '@google/genai';

const AIHub: React.FC = () => {
  const [activeTool, setActiveTool] = useState<'image' | 'video' | 'voice' | 'grounding'>('image');
  
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">AI Studio</h2>
          <p className="text-gray-500 mt-1">Harness the power of Gemini 3 & 2.5 for your manufacturing workflow.</p>
        </div>
      </div>

      <div className="flex gap-2 bg-white p-1 rounded-2xl border border-gray-100 shadow-sm w-fit">
        <ToolTab active={activeTool === 'image'} onClick={() => setActiveTool('image')} icon={ImageIcon} label="Image Edit" />
        <ToolTab active={activeTool === 'video'} onClick={() => setActiveTool('video')} icon={Video} label="Video Lab" />
        <ToolTab active={activeTool === 'voice'} onClick={() => setActiveTool('voice')} icon={Mic} label="Voice Assistant" />
        <ToolTab active={activeTool === 'grounding'} onClick={() => setActiveTool('grounding')} icon={Search} label="Search & Maps" />
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden min-h-[600px]">
        {activeTool === 'image' && <ImageTool />}
        {activeTool === 'video' && <VideoTool />}
        {activeTool === 'voice' && <VoiceTool />}
        {activeTool === 'grounding' && <GroundingTool />}
      </div>
    </div>
  );
};

const ToolTab = ({ active, onClick, icon: Icon, label }: any) => (
  <button 
    onClick={onClick}
    className={`px-6 py-2 rounded-xl flex items-center gap-2 font-bold text-sm transition-all ${
      active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-gray-500 hover:bg-gray-50'
    }`}
  >
    <Icon size={18} />
    {label}
  </button>
);

const ImageTool = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const processImage = async () => {
    if (!image || !prompt) return;
    setLoading(true);
    const base64 = image.split(',')[1];
    const edited = await geminiService.editImage(base64, prompt);
    setResult(edited);
    setLoading(false);
  };

  return (
    <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="space-y-6">
        <div className="aspect-video bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center overflow-hidden relative group">
          {image ? (
            <>
              <img src={image} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button onClick={() => setImage(null)} className="bg-white text-red-600 px-4 py-2 rounded-xl font-bold">Replace Image</button>
              </div>
            </>
          ) : (
            <>
              <input type="file" id="img-up" hidden onChange={handleUpload} />
              <label htmlFor="img-up" className="cursor-pointer flex flex-col items-center">
                <ImageIcon size={48} className="text-gray-300 mb-4" />
                <span className="font-bold text-gray-500">Click to upload product photo</span>
              </label>
            </>
          )}
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Edit Instructions</label>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Add a professional studio lighting effect, Remove the background..."
            className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none h-32"
          />
        </div>
        <button 
          onClick={processImage}
          disabled={loading || !image || !prompt}
          className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2 transition-all"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
          Process with Gemini 2.5 Flash
        </button>
      </div>
      <div className="space-y-6">
        <h4 className="font-bold text-gray-800">Preview Result</h4>
        <div className="aspect-video bg-gray-100 rounded-3xl border border-gray-200 flex flex-col items-center justify-center overflow-hidden relative">
          {result ? <img src={result} className="w-full h-full object-cover" /> : <p className="text-gray-400 italic">Result will appear here</p>}
          {loading && <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center"><Loader2 size={40} className="text-indigo-600 animate-spin" /></div>}
        </div>
        {result && (
          <button className="flex items-center gap-2 text-indigo-600 font-bold hover:underline mx-auto">
            <Download size={20} /> Download Enhanced Image
          </button>
        )}
      </div>
    </div>
  );
};

const VideoTool = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGen = async () => {
    if (!image) return;
    
    // Check key selection as per instructions
    const aistudio = (window as any).aistudio;
    if (aistudio && !(await aistudio.hasSelectedApiKey())) {
      await aistudio.openSelectKey();
    }

    setLoading(true);
    try {
      const base64 = image.split(',')[1];
      const url = await geminiService.generateVideoFromImage(base64, prompt);
      setVideoUrl(url);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="space-y-6">
        <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 mb-6">
          <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-2">
            <Video className="text-indigo-600" />
            Veo AI Video Generation
          </h4>
          <p className="text-sm text-indigo-700">Turn static manufacturing site photos into dynamic walkthroughs or product showcases.</p>
        </div>
        <div className="aspect-video bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center overflow-hidden relative group">
          {image ? (
            <img src={image} className="w-full h-full object-cover" />
          ) : (
            <label className="cursor-pointer flex flex-col items-center">
              <input type="file" hidden onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  const r = new FileReader();
                  r.onload = () => setImage(r.result as string);
                  r.readAsDataURL(f);
                }
              }} />
              <ImageIcon size={40} className="text-gray-300 mb-2" />
              <span className="text-xs font-bold text-gray-400">Upload Reference Image</span>
            </label>
          )}
        </div>
        <input 
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Motion description (e.g. Slow pan across the warehouse floor)"
          className="w-full bg-gray-50 border border-gray-100 rounded-xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <button 
          onClick={handleGen}
          disabled={loading || !image}
          className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Play size={20} />}
          {loading ? 'Veo is generating video...' : 'Generate Veo Video'}
        </button>
      </div>
      <div className="space-y-6">
        <h4 className="font-bold text-gray-800">Generated Video</h4>
        <div className="aspect-video bg-black rounded-3xl overflow-hidden flex items-center justify-center border border-gray-800 shadow-2xl relative">
          {videoUrl ? (
            <video src={videoUrl} controls className="w-full h-full" autoPlay loop />
          ) : (
            <div className="text-center text-gray-600">
              <Video size={48} className="mx-auto mb-4 opacity-20" />
              <p className="text-sm italic">Video will be processed by Veo</p>
            </div>
          )}
          {loading && (
            <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-white gap-4">
              <Loader2 size={40} className="animate-spin" />
              <div className="text-center">
                <p className="font-bold">Generating Motion...</p>
                <p className="text-xs text-gray-400 mt-1">This usually takes about 2-3 minutes.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const VoiceTool = () => {
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState('Assistant is ready');
  const [transcription, setTranscription] = useState('');
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const toggleVoice = () => {
    if (isActive) {
      setIsActive(false);
      setStatus('Assistant is ready');
    } else {
      setIsActive(true);
      setStatus('Listening...');
      startSession();
    }
  };

  const startSession = async () => {
    try {
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const inputCtx = new AudioContext({ sampleRate: 16000 });
      
      const sessionPromise = geminiService.connectLive({
        onopen: () => {
          const source = inputCtx.createMediaStreamSource(stream);
          const processor = inputCtx.createScriptProcessor(4096, 1, 1);
          processor.onaudioprocess = (e) => {
            const data = e.inputBuffer.getChannelData(0);
            const int16 = new Int16Array(data.length);
            for (let i = 0; i < data.length; i++) int16[i] = data[i] * 32768;
            sessionPromise.then(session => {
              session.sendRealtimeInput({ media: { data: encodeAudio(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' } });
            });
          };
          source.connect(processor);
          processor.connect(inputCtx.destination);
        },
        onmessage: async (msg) => {
          const audio = msg.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
          if (audio) {
            const ctx = outputAudioContextRef.current!;
            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
            const buffer = await decodeAudioData(decodeAudio(audio), ctx, 24000, 1);
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            source.connect(ctx.destination);
            source.start(nextStartTimeRef.current);
            nextStartTimeRef.current += buffer.duration;
            sourcesRef.current.add(source);
            source.onended = () => sourcesRef.current.delete(source);
          }
          if (msg.serverContent?.interrupted) {
            sourcesRef.current.forEach(s => s.stop());
            sourcesRef.current.clear();
            nextStartTimeRef.current = 0;
          }
        },
        onerror: (e) => {
          console.error('Live error:', e);
          setIsActive(false);
          setStatus('Assistant is ready');
        },
        onclose: () => {
          console.log('Live closed');
          setIsActive(false);
          setStatus('Assistant is ready');
        }
      });
    } catch (err) {
      console.error(err);
      setIsActive(false);
    }
  };

  return (
    <div className="p-12 flex flex-col items-center justify-center text-center space-y-8">
      <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 relative ${
        isActive ? 'bg-indigo-600 scale-110 shadow-[0_0_60px_rgba(79,70,229,0.4)]' : 'bg-gray-100'
      }`}>
        {isActive && (
          <div className="absolute inset-[-20px] rounded-full border border-indigo-200 animate-ping"></div>
        )}
        <Mic size={48} className={isActive ? 'text-white' : 'text-gray-400'} />
      </div>
      <div>
        <h3 className="text-2xl font-bold text-gray-900">{status}</h3>
        <p className="text-gray-500 mt-2 max-w-md">Talk to V-Fab Pro naturally. Ask about inventory status or create production orders via voice.</p>
      </div>
      <button 
        onClick={toggleVoice}
        className={`px-12 py-4 rounded-2xl font-bold transition-all ${
          isActive ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-indigo-600 text-white shadow-xl shadow-indigo-100 hover:bg-indigo-700'
        }`}
      >
        {isActive ? 'Stop Conversation' : 'Start Voice Assistant'}
      </button>

      <div className="w-full max-w-xl bg-gray-50 p-6 rounded-3xl border border-gray-100 text-left">
        <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm mb-4">
          <Globe size={16} /> Real-time Transcription
        </div>
        <p className="text-gray-500 italic text-sm">
          {isActive ? 'Live API is transcribing your speech...' : 'Press start to begin voice interaction.'}
        </p>
      </div>
    </div>
  );
};

const GroundingTool = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{text: string, sources: any[]} | null>(null);
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState<'search' | 'maps'>('search');

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    try {
      if (type === 'search') {
        const res = await geminiService.searchGrounding(query);
        setResults(res);
      } else {
        // Mock geolocation for maps grounding as requested
        const res = await geminiService.mapsGrounding(query, 33.6844, 73.0479); // Islamabad coordinates
        setResults(res);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex gap-4 p-1 bg-gray-100 rounded-2xl w-fit mx-auto">
        <button 
          onClick={() => setType('search')}
          className={`px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 ${type === 'search' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500'}`}
        >
          <Search size={16} /> Google Search
        </button>
        <button 
          onClick={() => setType('maps')}
          className={`px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 ${type === 'maps' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500'}`}
        >
          <MapPin size={16} /> Google Maps
        </button>
      </div>

      <div className="max-w-2xl mx-auto flex gap-2">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={type === 'search' ? "Search latest market rates, news..." : "Find nearby Godowns, hardware stores..."}
          className="flex-1 bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <button 
          onClick={handleSearch}
          disabled={loading}
          className="bg-indigo-600 text-white p-4 rounded-2xl hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Send size={24} />}
        </button>
      </div>

      {results && (
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Sparkles className="text-indigo-600" size={18} />
                AI Grounded Response
              </h4>
              <div className="text-gray-700 leading-relaxed prose prose-sm">
                {results.text}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold text-gray-800">Verified Sources</h4>
            <div className="space-y-3">
              {results.sources.map((s, i) => (
                <div key={i} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-indigo-100 transition-colors">
                  <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold mb-1">
                    <Globe size={12} /> {type === 'search' ? 'Web Source' : 'Maps Data'}
                  </div>
                  <p className="text-sm font-bold text-gray-800 line-clamp-1">{s.web?.title || s.maps?.title || 'Unknown Source'}</p>
                  <a 
                    href={s.web?.uri || s.maps?.uri} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-[10px] text-gray-400 hover:underline truncate block mt-1"
                  >
                    {s.web?.uri || s.maps?.uri}
                  </a>
                </div>
              ))}
              {results.sources.length === 0 && <p className="text-xs text-gray-400 italic">No direct links available for this snippet.</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIHub;
