import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { FileText, Upload, Loader2, Copy, Download, Check, Edit3 } from 'lucide-react';
import { parseVTT, MeetingMinutes } from './types';
import { generateMeetingMinutes } from './services/gemini';
import { MinutesPreview } from './components/MinutesPreview';
import { MinutesEditor } from './components/MinutesEditor';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

type AppState = 'upload' | 'loading' | 'editing' | 'preview';

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [state, setState] = useState<AppState>('upload');
  const [minutes, setMinutes] = useState<MeetingMinutes | null>(null);
  const [copied, setCopied] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/vtt': ['.vtt'],
      'text/plain': ['.txt']
    },
    multiple: false
  });

  const handleGenerate = async () => {
    if (!file) return;
    setState('loading');
    try {
      const content = await file.text();
      const transcript = parseVTT(content);
      
      // 获取文件的最后修改日期作为参考
      const fileDate = new Date(file.lastModified).toISOString().split('T')[0];
      
      const result = await generateMeetingMinutes(transcript, fileDate);
      setMinutes(result);
      setState('editing');
    } catch (error) {
      console.error("Generation failed:", error);
      alert("Failed to generate meeting minutes. Please try again.");
      setState('upload');
    }
  };

  const handleSaveEdits = (updated: MeetingMinutes) => {
    setMinutes(updated);
    setState('preview');
  };

  const copyHtml = () => {
    const element = document.getElementById('minutes-content');
    if (element) {
      const html = element.outerHTML;
      const fullHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    body { background-color: #f8fafc; padding: 2rem; font-family: 'Inter', sans-serif; }
  </style>
</head>
<body>
  <div class="max-w-5xl mx-auto">
    ${html}
  </div>
</body>
</html>`;
      navigator.clipboard.writeText(fullHtml);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const downloadHtml = () => {
    const element = document.getElementById('minutes-content');
    if (element) {
      const html = element.outerHTML;
      const fullHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${minutes?.title || 'Meeting Minutes'}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    body { 
      background-color: #f8fafc; 
      padding: 2rem 1rem; 
      font-family: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif; 
    }
    @media print {
      body { background-color: white; padding: 0; }
      .no-print { display: none; }
    }
  </style>
</head>
<body>
  <div class="max-w-5xl mx-auto">
    ${html}
  </div>
</body>
</html>`;
      const blob = new Blob([fullHtml], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${minutes?.title || 'meeting-minutes'}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] py-12 px-4 font-sans selection:bg-blue-100">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-[#0056b3] rounded-[2rem] shadow-2xl shadow-blue-200 mb-6"
          >
            <FileText className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-5xl font-black text-gray-900 tracking-tight mb-4">Meeting Minutes AI</h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Transform your Microsoft Teams VTT transcripts into professional, structured meeting minutes ready for your corporate portal.
          </p>
        </header>

        <main className="space-y-8">
          <AnimatePresence mode="wait">
            {/* Upload Section */}
            {state === 'upload' && (
              <motion.div 
                key="upload"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200/50 p-10 max-w-2xl mx-auto border border-gray-100"
              >
                <div 
                  {...getRootProps()} 
                  className={cn(
                    "border-2 border-dashed rounded-[2rem] p-16 text-center transition-all cursor-pointer group",
                    isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-blue-400 hover:bg-gray-50"
                  )}
                >
                  <input {...getInputProps()} />
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Upload className="w-10 h-10 text-blue-600" />
                    </div>
                    <p className="text-xl font-bold text-gray-900 mb-2">
                      {file ? file.name : "Drop your VTT transcript here"}
                    </p>
                    <p className="text-gray-400 font-medium">
                      or click to browse from your computer
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={!file}
                  className={cn(
                    "w-full mt-8 py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 shadow-xl",
                    !file ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-[#0056b3] text-white hover:bg-blue-700 hover:shadow-blue-200 active:scale-[0.98]"
                  )}
                >
                  Analyze & Generate Minutes
                </button>
              </motion.div>
            )}

            {/* Loading Section */}
            {state === 'loading' && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-32"
              >
                <div className="relative inline-block">
                  <div className="w-24 h-24 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="w-8 h-8 text-blue-600 animate-pulse" />
                  </div>
                </div>
                <h2 className="text-2xl font-black text-gray-900 mt-8">AI is processing your meeting...</h2>
                <p className="text-gray-400 mt-2 font-medium">Identifying participants, milestones, and action items.</p>
              </motion.div>
            )}

            {/* Editing Section */}
            {state === 'editing' && minutes && (
              <motion.div 
                key="editing"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
              >
                <MinutesEditor 
                  initialMinutes={minutes} 
                  onSave={handleSaveEdits} 
                  onCancel={() => setState('upload')} 
                />
              </motion.div>
            )}

            {/* Preview Section */}
            {state === 'preview' && minutes && (
              <motion.div 
                key="preview"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <div className="flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-[2rem] shadow-xl border border-gray-100 gap-6">
                  <div className="flex items-center gap-6">
                    <button 
                      onClick={() => setState('upload')}
                      className="text-sm font-bold text-gray-400 hover:text-blue-600 transition-colors"
                    >
                      ← Start New
                    </button>
                    <div className="h-8 w-px bg-gray-100" />
                    <button 
                      onClick={() => setState('editing')}
                      className="flex items-center gap-2 px-5 py-2.5 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-bold text-gray-700 transition-all active:scale-95"
                    >
                      <Edit3 className="w-4 h-4" /> Refine Content
                    </button>
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={copyHtml}
                      className="flex items-center gap-2 px-6 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-bold text-gray-700 transition-all active:scale-95"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                      {copied ? "Copied!" : "Copy HTML"}
                    </button>
                    <button 
                      onClick={downloadHtml}
                      className="flex items-center gap-2 px-8 py-3 bg-[#0056b3] hover:bg-blue-700 text-white rounded-xl text-sm font-black transition-all shadow-xl shadow-blue-200 active:scale-95"
                    >
                      <Download className="w-4 h-4" />
                      Publish to HTML
                    </button>
                  </div>
                </div>

                <MinutesPreview minutes={minutes} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="mt-20 text-center text-gray-400 text-sm">
          <p>© 2026 AI Corporate Tools. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
