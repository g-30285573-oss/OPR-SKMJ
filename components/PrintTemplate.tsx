
import React from 'react';
import { ReportData } from '../types';

interface Props {
  data: ReportData;
}

const PrintTemplate: React.FC<Props> = ({ data }) => {
  const imageCount = data.images.length;
  // Use 2x2 grid if 4 or fewer images are provided, otherwise use 3x2
  const isSmallGrid = imageCount <= 4;
  const gridCols = isSmallGrid ? 'grid-cols-2' : 'grid-cols-3';
  const totalSlots = isSmallGrid ? 4 : 6;

  // Format date helper
  const formatDate = (dateStr: string) => {
    if (!dateStr) return '-';
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('ms-MY', { day: '2-digit', month: '2-digit', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="p-0 m-0 text-black">
      {/* Header Section */}
      <div className="flex items-center border-b-2 border-black pb-4 mb-4">
        <img 
          src="https://lh3.googleusercontent.com/d/16inEscukm6GX1zTqQUpRdHTE0n6RZb5R" 
          alt="Logo SKMJ" 
          className="h-24 w-auto mr-6"
        />
        <div className="flex-1">
          <h1 className="text-2xl font-bold leading-tight">SK MERPATI JEPANG</h1>
          <h2 className="text-xl font-bold">LAPORAN OPR (ONE PAGE REPORT)</h2>
          <p className="text-sm italic">Sila lampirkan laporan ini untuk urusan rasmi sekolah.</p>
        </div>
      </div>

      {/* Main Content Table */}
      <table className="w-full report-table border-collapse">
        <tbody>
          <tr>
            <th className="w-1/4 text-left font-bold uppercase">Nama Program</th>
            <td className="w-3/4 font-bold text-blue-900">{data.namaProgram || '-'}</td>
          </tr>
          <tr>
            <th className="text-left font-bold uppercase">Anjuran</th>
            <td>{data.anjuran || '-'}</td>
          </tr>
          <tr>
            <th className="text-left font-bold uppercase">Tempoh Program</th>
            <td>{formatDate(data.tarikhMula)} sehingga {formatDate(data.tarikhTamat)}</td>
          </tr>
          <tr>
            <th className="text-left font-bold uppercase">Masa</th>
            <td>{data.masa || '-'}</td>
          </tr>
          <tr>
            <th className="text-left font-bold uppercase">Tempat</th>
            <td>{data.tempat || '-'}</td>
          </tr>
          <tr>
            <th className="text-left font-bold uppercase">Sasaran</th>
            <td>{data.sasaran || '-'}</td>
          </tr>
          <tr>
            <th className="text-left font-bold uppercase">Objektif</th>
            <td>
              <p className="whitespace-pre-wrap">{data.objektif || '-'}</p>
            </td>
          </tr>
          <tr>
            <th className="text-left font-bold uppercase">Aktiviti</th>
            <td>
              <p className="whitespace-pre-wrap">{data.aktiviti || '-'}</p>
            </td>
          </tr>
          <tr>
            <th className="text-left font-bold uppercase">Kekuatan</th>
            <td className="text-green-800">
              <p className="whitespace-pre-wrap font-medium">{data.kekuatan || '-'}</p>
            </td>
          </tr>
          <tr>
            <th className="text-left font-bold uppercase">Kelemahan</th>
            <td className="text-red-800">
              <p className="whitespace-pre-wrap font-medium">{data.kelemahan || '-'}</p>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Images Section - Dynamic Grid */}
      <div className="mt-6">
        <h3 className="text-lg font-bold border-b border-black mb-3 uppercase">Lampiran Bergambar</h3>
        <div className={`grid ${gridCols} gap-3`}>
          {Array.from({ length: totalSlots }).map((_, idx) => (
            <div key={idx} className="border border-black aspect-[4/3] flex items-center justify-center bg-gray-50 overflow-hidden relative">
              {data.images[idx] ? (
                <img src={data.images[idx]} className="w-full h-full object-cover" alt={`Lampiran ${idx + 1}`} />
              ) : (
                <span className="text-gray-300 text-[10pt]">Ruang Gambar {idx + 1}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Signature Section */}
      <div className="mt-8 flex justify-between">
        <div className="w-1/2">
          <p className="mb-14">Laporan disediakan oleh:</p>
          <div className="border-b border-black w-3/4 mb-1"></div>
          <p className="font-bold uppercase">{data.disediakanOleh || '(Nama Pegawai)'}</p>
          <p className="text-sm">Tarikh: {new Date().toLocaleDateString('ms-MY')}</p>
        </div>
        <div className="w-1/2 flex flex-col items-end">
          <p className="mb-14">Disahkan oleh:</p>
          <div className="border-b border-black w-3/4 mb-1"></div>
          <p className="font-bold uppercase text-right">(Cop Rasmi & Tandatangan)</p>
          <p className="text-sm text-right">Tarikh: ....................................</p>
        </div>
      </div>
    </div>
  );
};

export default PrintTemplate;
