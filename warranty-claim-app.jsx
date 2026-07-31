import React, { useState } from 'react';
import { 
  PlusCircle, 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search, 
  Filter, 
  Eye, 
  Check, 
  X,
  BatteryCharging,
  LayoutDashboard
} from 'lucide-react';

export default function WarrantyApp() {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'form', 'detail'
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Mock Data Awal berdasarkan format gambar
  const [claims, setClaims] = useState([
    {
      id: '01 / PLT-BDE / CWR / 2025',
      claimTo: 'PT. SWI',
      claimType: 'COMPONENT / PART',
      claimDate: '2025-11-26',
      codeUnit: 'HDK3011',
      modelUnit: 'HD785-7',
      snUnit: '616085',
      engineModel: 'SAA6D170E-5',
      hmFailure: '1672',
      locationUnit: 'Site GAM - KAUBUN',
      statusUnit: 'OPERASI',
      problemIssue: 'BATTERY BROKEN',
      supportingComments: 'CHECK & REPLACE COMPONENT',
      component: 'ELECTRICAL',
      subComponent: 'BATTERY N200',
      partNumber: '0092T47017',
      lifetimeComponent: '48 HARI',
      lastRemoveDate: '2025-10-11',
      lastInstallDate: '2025-11-26',
      status: 'PENDING', // PENDING, ACCEPT, POLICY/PRORATE, REJECT
      scheduleFollowUp: ''
    }
  ]);

  // Form State
  const [formData, setFormData] = useState({
    claimTo: 'PT. SWI',
    claimType: 'COMPONENT / PART',
    claimDate: new Date().toISOString().split('T')[0],
    codeUnit: '',
    modelUnit: '',
    snUnit: '',
    engineModel: '',
    hmFailure: '',
    locationUnit: '',
    statusUnit: 'OPERASI',
    problemIssue: '',
    supportingComments: '',
    component: 'ELECTRICAL',
    subComponent: 'BATTERY N200',
    partNumber: '',
    lifetimeComponent: '',
    lastRemoveDate: '',
    lastInstallDate: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    const newClaim = {
      ...formData,
      id: `${String(claims.length + 1).padStart(2, '0')} / PLT-BDE / CWR / 2026`,
      status: 'PENDING',
      scheduleFollowUp: ''
    };
    setClaims([newClaim, ...claims]);
    alert('Form Warranty Claim berhasil dikirim!');
    setActiveTab('dashboard');
  };

  const handleDecision = (id, newStatus, followUpText) => {
    setClaims(claims.map(c => {
      if (c.id === id) {
        return { ...c, status: newStatus, scheduleFollowUp: followUpText };
      }
      return c;
    }));
    if (selectedClaim && selectedClaim.id === id) {
      setSelectedClaim(prev => ({ ...prev, status: newStatus, scheduleFollowUp: followUpText }));
    }
  };

  // Filter Claims
  const filteredClaims = claims.filter(c => {
    const matchesSearch = c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.codeUnit.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.subComponent.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Analytics Stats
  const totalClaims = claims.length;
  const pendingClaims = claims.filter(c => c.status === 'PENDING').length;
  const acceptedClaims = claims.filter(c => c.status === 'ACCEPT').length;
  const prorateClaims = claims.filter(c => c.status === 'POLICY/PRORATE').length;
  const rejectedClaims = claims.filter(c => c.status === 'REJECT').length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-4 md:p-8">
      {/* Header */}
      <header className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-3 rounded-lg text-white">
            <BatteryCharging className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">PT. STARWAGEN INDONESIA</h1>
            <p className="text-sm text-slate-500">Warranty Claim Management & Customer Service Portal</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === 'dashboard' 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('form')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === 'form' 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            Input Form Klaim
          </button>
        </div>
      </header>

      {/* DASHBOARD VIEW */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold text-slate-400 uppercase">Total Klaim</span>
              <p className="text-2xl font-bold text-slate-800 mt-1">{totalClaims}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm bg-amber-50/30">
              <span className="text-xs font-semibold text-amber-600 uppercase">Menunggu Review</span>
              <p className="text-2xl font-bold text-amber-700 mt-1">{pendingClaims}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-emerald-200 shadow-sm bg-emerald-50/30">
              <span className="text-xs font-semibold text-emerald-600 uppercase">Disetujui (Accept)</span>
              <p className="text-2xl font-bold text-emerald-700 mt-1">{acceptedClaims}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-blue-200 shadow-sm bg-blue-50/30">
              <span className="text-xs font-semibold text-blue-600 uppercase">Policy / Prorate</span>
              <p className="text-2xl font-bold text-blue-700 mt-1">{prorateClaims}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-rose-200 shadow-sm bg-rose-50/30">
              <span className="text-xs font-semibold text-rose-600 uppercase">Ditolak (Reject)</span>
              <p className="text-2xl font-bold text-rose-700 mt-1">{rejectedClaims}</p>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            {/* Filters */}
            <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50">
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari Claim No / Unit Code / Battery..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Filter className="w-4 h-4 text-slate-500" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-slate-300 rounded-lg py-2 px-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="ALL">Semua Status</option>
                  <option value="PENDING">PENDING</option>
                  <option value="ACCEPT">ACCEPT</option>
                  <option value="POLICY/PRORATE">POLICY/PRORATE</option>
                  <option value="REJECT">REJECT</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-100 text-slate-700 uppercase font-semibold text-xs border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Claim No</th>
                    <th className="py-3 px-4">Tanggal Klaim</th>
                    <th className="py-3 px-4">Unit / SN</th>
                    <th className="py-3 px-4">Baterai (Part No)</th>
                    <th className="py-3 px-4">Problem</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredClaims.length > 0 ? (
                    filteredClaims.map((claim) => (
                      <tr key={claim.id} className="hover:bg-slate-50 transition">
                        <td className="py-3 px-4 font-mono font-medium text-slate-900">{claim.id}</td>
                        <td className="py-3 px-4">{claim.claimDate}</td>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-800">{claim.codeUnit}</div>
                          <div className="text-xs text-slate-400">{claim.modelUnit} ({claim.snUnit})</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-slate-800">{claim.subComponent}</div>
                          <div className="text-xs text-slate-400">{claim.partNumber}</div>
                        </td>
                        <td className="py-3 px-4 max-w-xs truncate text-rose-600 font-medium">
                          {claim.problemIssue}
                        </td>
                        <td className="py-3 px-4">
                          <StatusBadge status={claim.status} />
                        </td>
                        <td className="py-3 px-4 text-center">
                          <button
                            onClick={() => {
                              setSelectedClaim(claim);
                              setActiveTab('detail');
                            }}
                            className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600 px-3 py-1.5 rounded-md border border-slate-200 transition text-xs font-medium"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Review
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center py-8 text-slate-400">
                        Tidak ada data klaim yang ditemukan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* FORM INPUT VIEW (CUSTOMER & SELLER) */}
      {activeTab === 'form' && (
        <div className="max-w-4xl mx-auto bg-white p-6 md:p-10 rounded-xl shadow-md border border-slate-300">
          <div className="border-b-2 border-slate-800 pb-4 mb-6 text-center">
            <h2 className="text-xl font-bold text-slate-900 tracking-wide uppercase">Warranty / Policy Claim Form</h2>
            <p className="text-xs text-slate-500 mt-1">PT. STARWAGEN INDONESIA</p>
          </div>

          <form onSubmit={handleSubmitForm} className="space-y-6">
            {/* Header Form Data */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Claim To</label>
                <input
                  type="text"
                  name="claimTo"
                  value={formData.claimTo}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm font-medium bg-slate-100"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Claim Type</label>
                <select
                  name="claimType"
                  value={formData.claimType}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm bg-white"
                >
                  <option value="COMPONENT / PART">COMPONENT / PART</option>
                  <option value="CONMON (PAP, PPM, VHMS, MAGPLUG, FLUID CONSUMPTION, DLL)">CONMON</option>
                </select>
              </div>
            </div>

            {/* Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">CLAIM DATE</label>
                <input
                  type="date"
                  name="claimDate"
                  value={formData.claimDate}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ENGINE MODEL</label>
                <input
                  type="text"
                  name="engineModel"
                  placeholder="Contoh: SAA6D170E-5"
                  value={formData.engineModel}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">CODE UNIT</label>
                <input
                  type="text"
                  name="codeUnit"
                  placeholder="Contoh: HDK3011"
                  value={formData.codeUnit}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">HM FAILURE</label>
                <input
                  type="text"
                  name="hmFailure"
                  placeholder="Contoh: 1672"
                  value={formData.hmFailure}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">MODEL UNIT</label>
                <input
                  type="text"
                  name="modelUnit"
                  placeholder="Contoh: HD785-7"
                  value={formData.modelUnit}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">LOCATION UNIT</label>
                <input
                  type="text"
                  name="locationUnit"
                  placeholder="Contoh: Site GAM - KAUBUN"
                  value={formData.locationUnit}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">SN UNIT</label>
                <input
                  type="text"
                  name="snUnit"
                  placeholder="Contoh: 616085"
                  value={formData.snUnit}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">STATUS UNIT</label>
                <div className="flex gap-4 mt-2">
                  <label className="flex items-center text-sm font-medium">
                    <input
                      type="radio"
                      name="statusUnit"
                      value="OPERASI"
                      checked={formData.statusUnit === 'OPERASI'}
                      onChange={handleInputChange}
                      className="mr-1.5"
                    />
                    OPERASI
                  </label>
                  <label className="flex items-center text-sm font-medium">
                    <input
                      type="radio"
                      name="statusUnit"
                      value="BREAKDOWN"
                      checked={formData.statusUnit === 'BREAKDOWN'}
                      onChange={handleInputChange}
                      className="mr-1.5"
                    />
                    BREAKDOWN
                  </label>
                </div>
              </div>
            </div>

            {/* Problem & Comments */}
            <div className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1 bg-slate-800 text-white p-1 px-2 rounded">
                  PROBLEM ISSUE
                </label>
                <textarea
                  name="problemIssue"
                  rows="2"
                  placeholder="Deskripsi Kerusakan (misal: BATTERY BROKEN / LOKAL SHORT)"
                  value={formData.problemIssue}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded p-2 text-sm font-semibold text-rose-600 focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1 bg-slate-800 text-white p-1 px-2 rounded">
                  SUPPORTING COMMENTS
                </label>
                <textarea
                  name="supportingComments"
                  rows="2"
                  placeholder="Contoh: CHECK & REPLACE COMPONENT"
                  value={formData.supportingComments}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Failed Component Info */}
            <div className="border border-slate-200 p-4 rounded-lg bg-slate-50/50 space-y-4">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider bg-slate-800 text-white p-1 px-2 rounded">
                FAILED COMPONENT INFORMATION
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">COMPONENT</label>
                  <input
                    type="text"
                    name="component"
                    value={formData.component}
                    onChange={handleInputChange}
                    className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">PART NUMBER</label>
                  <input
                    type="text"
                    name="partNumber"
                    placeholder="Contoh: 0092T47017"
                    value={formData.partNumber}
                    onChange={handleInputChange}
                    className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">SUB COMPONENT</label>
                  <input
                    type="text"
                    name="subComponent"
                    placeholder="Contoh: BATTERY N200"
                    value={formData.subComponent}
                    onChange={handleInputChange}
                    className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">LAST REMOVE (DATE/HM)</label>
                  <input
                    type="date"
                    name="lastRemoveDate"
                    value={formData.lastRemoveDate}
                    onChange={handleInputChange}
                    className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">LIFETIME COMPONENT (HARI)</label>
                  <input
                    type="text"
                    name="lifetimeComponent"
                    placeholder="Contoh: 48 HARI"
                    value={formData.lifetimeComponent}
                    onChange={handleInputChange}
                    className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">LAST INSTALL (DATE/HM)</label>
                  <input
                    type="date"
                    name="lastInstallDate"
                    value={formData.lastInstallDate}
                    onChange={handleInputChange}
                    className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => setActiveTab('dashboard')}
                className="px-5 py-2.5 border border-slate-300 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-100 transition"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition shadow-sm"
              >
                Kirim Form Claim
              </button>
            </div>
          </form>
        </div>
      )}

      {/* REVIEW & DECISION DETAIL VIEW (ADMIN / SELLER) */}
      {activeTab === 'detail' && selectedClaim && (
        <div className="max-w-4xl mx-auto space-y-6">
          <button
            onClick={() => setActiveTab('dashboard')}
            className="text-sm font-medium text-blue-600 hover:underline flex items-center gap-1"
          >
            ← Kembali ke Dashboard
          </button>

          {/* Form Print-out Simulation Card */}
          <div className="bg-white p-8 rounded-xl shadow-md border border-slate-300 font-sans">
            <div className="flex justify-between items-start border-b-2 border-black pb-4 mb-4">
              <div className="border border-black px-4 py-1 text-xs font-bold">
                CLAIM TO: {selectedClaim.claimTo}
              </div>
              <h2 className="text-xl font-bold border-b-2 border-black tracking-wider text-center">
                WARRANTY/POLICY CLAIM FORM
              </h2>
              <div className="border border-black px-4 py-1 text-xs font-bold">
                CLAIM NO: {selectedClaim.id}
              </div>
            </div>

            {/* Checkboxes */}
            <div className="flex justify-around mb-6 text-xs font-bold">
              <div>[{selectedClaim.claimType === 'COMPONENT / PART' ? ' X ' : '   '}] COMPONENT / PART</div>
              <div>[{selectedClaim.claimType !== 'COMPONENT / PART' ? ' X ' : '   '}] CONMON (PAP, PPM, VHMS, MAGPLUG, FLUID CONSUMPTION, DLL)</div>
            </div>

            {/* Form Info Grid */}
            <div className="grid grid-cols-2 gap-y-2 text-xs border-b border-black pb-4 mb-4">
              <div><span className="font-bold inline-block w-32">CLAIM DATE</span> : {selectedClaim.claimDate}</div>
              <div><span className="font-bold inline-block w-32">ENGINE MODEL</span> : {selectedClaim.engineModel}</div>
              <div><span className="font-bold inline-block w-32">CODE UNIT</span> : {selectedClaim.codeUnit}</div>
              <div><span className="font-bold inline-block w-32">HM FAILURE</span> : {selectedClaim.hmFailure}</div>
              <div><span className="font-bold inline-block w-32">MODEL UNIT</span> : {selectedClaim.modelUnit}</div>
              <div><span className="font-bold inline-block w-32">LOCATION UNIT</span> : {selectedClaim.locationUnit}</div>
              <div><span className="font-bold inline-block w-32">SN UNIT</span> : {selectedClaim.snUnit}</div>
              <div>
                <span className="font-bold inline-block w-32">STATUS UNIT</span> : 
                [{selectedClaim.statusUnit === 'OPERASI' ? ' X ' : '   '}] OPERASI &nbsp;&nbsp;&nbsp;
                [{selectedClaim.statusUnit === 'BREAKDOWN' ? ' X ' : '   '}] BREAKDOWN
              </div>
            </div>

            {/* Problem & Comment */}
            <div className="mb-4">
              <div className="bg-black text-white text-center text-xs font-bold py-0.5 mb-1">PROBLEM ISSUE</div>
              <div className="text-center font-bold text-rose-600 text-sm py-2 border-b border-slate-200">{selectedClaim.problemIssue}</div>
            </div>

            <div className="mb-4">
              <div className="bg-black text-white text-center text-xs font-bold py-0.5 mb-1">SUPPORTING COMMENTS:</div>
              <div className="text-center font-medium text-xs py-2 border-b border-slate-200">{selectedClaim.supportingComments}</div>
            </div>

            {/* Failed Component Info */}
            <div className="mb-6">
              <div className="bg-black text-white text-center text-xs font-bold py-0.5 mb-2">FAILED COMPONENT INFORMATION</div>
              <div className="grid grid-cols-2 gap-y-2 text-xs">
                <div><span className="font-bold inline-block w-36">COMPONENT</span> : {selectedClaim.component}</div>
                <div><span className="font-bold inline-block w-36">PART NUMBER</span> : {selectedClaim.partNumber}</div>
                <div><span className="font-bold inline-block w-36">SUB COMPONENT</span> : {selectedClaim.subComponent}</div>
                <div><span className="font-bold inline-block w-36">LAST REMOVE (DATE_HM)</span> : {selectedClaim.lastRemoveDate}</div>
                <div><span className="font-bold inline-block w-36">LIFETIME COMPONEN</span> : {selectedClaim.lifetimeComponent}</div>
                <div><span className="font-bold inline-block w-36">LAST INSTALL (DATE_HM)</span> : {selectedClaim.lastInstallDate}</div>
              </div>
            </div>

            {/* Warranty Decision Box */}
            <div className="border-t-2 border-black pt-4 mt-6">
              <div className="bg-black text-white text-center text-xs font-bold py-0.5 mb-3">WARRANTY DECISION</div>
              
              <div className="flex justify-around items-center my-4 text-xs font-bold">
                <div className={`p-2 border ${selectedClaim.status === 'ACCEPT' ? 'bg-emerald-100 border-emerald-600 text-emerald-800' : 'border-slate-300'}`}>
                  [{selectedClaim.status === 'ACCEPT' ? ' X ' : '   '}] ACCEPT
                </div>
                <div className={`p-2 border ${selectedClaim.status === 'POLICY/PRORATE' ? 'bg-blue-100 border-blue-600 text-blue-800' : 'border-slate-300'}`}>
                  [{selectedClaim.status === 'POLICY/PRORATE' ? ' X ' : '   '}] POLICY/PRORATE
                </div>
                <div className={`p-2 border ${selectedClaim.status === 'REJECT' ? 'bg-rose-100 border-rose-600 text-rose-800' : 'border-slate-300'}`}>
                  [{selectedClaim.status === 'REJECT' ? ' X ' : '   '}] REJECT
                </div>
              </div>

              <div className="mt-4 border border-slate-300 rounded p-3 bg-slate-50">
                <span className="text-xs font-bold text-slate-700 block mb-1">SCHEDULE FOLLOW UP :</span>
                <p className="text-sm text-slate-800 italic">{selectedClaim.scheduleFollowUp || 'Belum ada catatan follow up.'}</p>
              </div>
            </div>
          </div>

          {/* Admin Decision Action Panel */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 space-y-4">
            <h3 className="font-bold text-slate-800 text-lg border-b pb-2">Keputusan PT. Starwagen Indonesia ( Seller Action )</h3>
            
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Catatan Schedule / Follow Up</label>
              <textarea
                id="followUpInput"
                rows="3"
                placeholder="Masukkan jadwal penggantian unit baru, instruksi retur barang, atau alasan penolakan..."
                defaultValue={selectedClaim.scheduleFollowUp}
                className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  const comment = document.getElementById('followUpInput').value;
                  handleDecision(selectedClaim.id, 'ACCEPT', comment);
                }}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-4 py-2 rounded-lg text-sm transition"
              >
                <Check className="w-4 h-4" /> Accept (Ganti Unit)
              </button>
              
              <button
                onClick={() => {
                  const comment = document.getElementById('followUpInput').value;
                  handleDecision(selectedClaim.id, 'POLICY/PRORATE', comment);
                }}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg text-sm transition"
              >
                <Clock className="w-4 h-4" /> Policy / Prorate
              </button>

              <button
                onClick={() => {
                  const comment = document.getElementById('followUpInput').value;
                  handleDecision(selectedClaim.id, 'REJECT', comment);
                }}
                className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-medium px-4 py-2 rounded-lg text-sm transition"
              >
                <X className="w-4 h-4" /> Reject Klaim
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Sub-component Badge Status
function StatusBadge({ status }) {
  switch (status) {
    case 'ACCEPT':
      return <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-1 rounded-full"><CheckCircle className="w-3 h-3"/> ACCEPT</span>;
    case 'POLICY/PRORATE':
      return <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full"><Clock className="w-3 h-3"/> PRORATE</span>;
    case 'REJECT':
      return <span className="inline-flex items-center gap-1 bg-rose-100 text-rose-800 text-xs font-semibold px-2.5 py-1 rounded-full"><XCircle className="w-3 h-3"/> REJECT</span>;
    default:
      return <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-1 rounded-full"><Clock className="w-3 h-3"/> PENDING</span>;
  }
}
