
import React, { useState, useRef } from 'react';
import { ReportData } from './types';
import ReportForm from './components/ReportForm';
import PrintTemplate from './components/PrintTemplate';

const App: React.FC = () => {
  const [data, setData] = useState<ReportData>({
    namaProgram: '',
    anjuran: '',
    tarikh: '',
    tarikhMula: '',
    tarikhTamat: '',
    masa: '',
    tempat: '',
    sasaran: '',
    objektif: '',
    aktiviti: '',
    kekuatan: '',
    kelemahan: '',
    disediakanOleh: '',
    images: [],
  });

  const handlePrint = () => {
    const confirmPrint = window.confirm('Adakah anda pasti mahu mencetak laporan ini?');
    if (confirmPrint) {
      window.print();
    }
  };

  return (
    <div className="min-h-screen">
      {/* UI Web Interface (Hidden on Print) */}
      <div className="no-print bg-slate-50 min-h-screen pb-12">
        <header className="bg-white border-b shadow-sm sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
            <img 
              src="https://lh3.googleusercontent.com/d/16inEscukm6GX1zTqQUpRdHTE0n6RZb5R" 
              alt="Logo SK Merpati Jepang" 
              className="h-16 w-auto object-contain"
              onError={(e) => {
                // Fallback if the Google Drive link is temperamental
                (e.target as HTMLImageElement).src = 'https://picsum.photos/100/100?text=SKMJ';
              }}
            />
            <div>
              <h1 className="text-xl font-bold text-slate-800 tracking-tight">SK MERPATI JEPANG</h1>
              <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Laporan OPR (One Page Report)</p>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto mt-8 px-4">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
            <div className="bg-blue-600 px-8 py-6">
              <h2 className="text-white text-xl font-semibold">Borang Pelaporan Aktiviti</h2>
              <p className="text-blue-100 text-sm mt-1">Sila lengkapkan butiran program di bawah untuk menjana laporan PDF.</p>
            </div>
            
            <div className="p-8">
              <ReportForm data={data} setData={setData} onPrint={handlePrint} />
            </div>
          </div>
          
          <footer className="mt-12 text-center text-slate-400 text-xs pb-8">
            &copy; {new Date().getFullYear()} SK Merpati Jepang. Direka untuk kegunaan rasmi sekolah.
          </footer>
        </main>
      </div>

      {/* Print-Only Template (Visible on Print) */}
      <div className="print-only">
        <PrintTemplate data={data} />
      </div>
    </div>
  );
};

export default App;
