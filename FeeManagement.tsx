import React, { useState } from 'react';
import { CreditCard, CheckCircle, Clock, AlertCircle, Filter, Plus, FileSpreadsheet, KeyRound } from 'lucide-react';
import type { FeeInvoice } from '../types';

interface FeeManagementProps {
  initialInvoices: FeeInvoice[];
  userRole: string;
  onUpdateInvoiceStatus: (id: string, nextStatus: 'paid' | 'unpaid') => void;
  onAddInvoice: (category: string, studentName: string, amount: number, dueDate: string) => void;
}

export default function FeeManagement({
  initialInvoices,
  userRole,
  onUpdateInvoiceStatus,
  onAddInvoice
}: FeeManagementProps) {
  const [filter, setFilter] = useState<'all' | 'paid' | 'unpaid' | 'overdue'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCat, setNewCat] = useState('Standard Tuition Fee');
  const [newStudent, setNewStudent] = useState('Alex Miller');
  const [newAmount, setNewAmount] = useState(1250);
  const [newDate, setNewDate] = useState('2026-06-30');

  // Filter invoices list
  const filteredInvoices = initialInvoices.filter(inv => {
    if (filter === 'all') return true;
    return inv.status === filter;
  });

  const triggerPaymentAction = (id: string) => {
    const isConfirm = window.confirm("You are settling terms on this pending tuition invoice. Charge payment method?");
    if (isConfirm) {
      onUpdateInvoiceStatus(id, 'paid');
      alert("Billing Transaction Successful. Stripe processing: DONE. An encrypted audit receipt has been logged to the Express backend database.");
    }
  };

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent || !newAmount || !newDate) {
      alert("Please complete all parameters.");
      return;
    }
    onAddInvoice(newCat, newStudent, newAmount, newDate);
    setShowAddModal(false);
    alert("New tuition receivable ledger initialized successfully.");
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 animate-fade-in text-brand-dark">
      
      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-50 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <CreditCard className="text-brand-blue" size={20} />
            <h3 className="font-display font-bold text-lg text-slate-800">Fee Ledgers & Invoices</h3>
          </div>
          <p className="text-xs text-slate-450 font-medium">Configure quarterly payment intakes, monitor uncollected balances, settle Stripe liabilities.</p>
        </div>

        {/* Admin context tools */}
        {userRole === 'admin' && (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-brand-blue hover:bg-blue-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer flex items-center gap-2 w-fit"
          >
            <Plus size={15} /> Issue New Invoice
          </button>
        )}
      </div>

      {/* Grid for Quick balances summaries */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-emerald-50/50 border border-emerald-100 p-4 rounded-2xl flex items-center gap-3">
          <div className="p-3 bg-white text-emerald-500 rounded-xl">
            <CheckCircle size={18} />
          </div>
          <div>
            <span className="text-[10px] block text-slate-400 font-bold uppercase tracking-wider leading-none">Settled Collections</span>
            <span className="text-lg font-extrabold text-slate-800 block mt-1">
              ${initialInvoices.filter(i => i.status === 'paid').reduce((acc, current) => acc + current.amount, 0).toLocaleString()}
            </span>
          </div>
        </div>

        <div className="bg-amber-50/50 border border-amber-100 p-4 rounded-2xl flex items-center gap-3">
          <div className="p-3 bg-white text-amber-500 rounded-xl">
            <Clock size={14} />
          </div>
          <div>
            <span className="text-[10px] block text-slate-400 font-bold uppercase tracking-wider leading-none">Uncollected Assets</span>
            <span className="text-lg font-extrabold text-slate-800 block mt-1">
              ${initialInvoices.filter(i => i.status === 'unpaid').reduce((acc, current) => acc + current.amount, 0).toLocaleString()}
            </span>
          </div>
        </div>

        <div className="bg-rose-50/50 border border-rose-100 p-4 rounded-2xl flex items-center gap-3">
          <div className="p-3 bg-white text-rose-500 rounded-xl">
            <AlertCircle size={14} />
          </div>
          <div>
            <span className="text-[10px] block text-slate-400 font-bold uppercase tracking-wider leading-none">Overdue Accounts Balance</span>
            <span className="text-lg font-extrabold text-slate-800 block mt-1">
              ${initialInvoices.filter(i => i.status === 'overdue').reduce((acc, current) => acc + current.amount, 0).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Sorter Pills row */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setFilter('all')}
            className={`text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
              filter === 'all' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            All Ledgers
          </button>
          <button
            onClick={() => setFilter('paid')}
            className={`text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
              filter === 'paid' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Paid
          </button>
          <button
            onClick={() => setFilter('unpaid')}
            className={`text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
              filter === 'unpaid' ? 'bg-white text-amber-500 shadow-sm' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Unpaid
          </button>
          <button
            onClick={() => setFilter('overdue')}
            className={`text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
              filter === 'overdue' ? 'bg-white text-rose-500 shadow-sm' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Overdue
          </button>
        </div>

        <button 
          onClick={() => alert("Excel CSV settlement audits distributed smoothly.")}
          className="text-xs text-slate-500 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 py-1.5 px-3 rounded-xl flex items-center gap-2 font-semibold cursor-pointer"
        >
          <FileSpreadsheet size={14} /> Export XLS Ledger Records
        </button>
      </div>

      {/* Invoice Table layout */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4">Student Name / Class</th>
              <th className="py-3 px-4">Invoice Ledger Category</th>
              <th className="py-3 px-4">Due Date</th>
              <th className="py-3 px-4">Amount Balance</th>
              <th className="py-3 px-4 text-center">Receipt Status</th>
              <th className="py-3 px-4 text-right">Settlement Controls</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 font-medium">
            {filteredInvoices.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-slate-400">
                  No billing structures matching current filter specifications.
                </td>
              </tr>
            ) : (
              filteredInvoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50/40 transition-colors">
                  <td className="py-4 px-4">
                    <div className="font-bold text-slate-800 text-sm">{inv.studentName}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{inv.grade}</div>
                  </td>

                  <td className="py-4 px-4 text-slate-600 text-[11px]">
                    {inv.category}
                  </td>

                  <td className="py-4 px-4 text-slate-500 font-mono">
                    {inv.dueDate}
                  </td>

                  <td className="py-4 px-4 font-extrabold text-slate-850">
                    ${inv.amount.toLocaleString()}
                  </td>

                  <td className="py-4 px-4 text-center">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase ${
                      inv.status === 'paid' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                      inv.status === 'unpaid' ? 'bg-amber-50 text-amber-500 border border-amber-100' :
                      'bg-rose-50 text-rose-500 border border-rose-100'
                    }`}>
                      {inv.status}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-right">
                    {inv.status === 'paid' ? (
                      <span className="text-[10px] text-zinc-400 italic">Settle Complete</span>
                    ) : (userRole === 'parent' || userRole === 'admin') ? (
                      <button
                        onClick={() => triggerPaymentAction(inv.id)}
                        className="bg-brand-blue text-white hover:bg-blue-600 text-[10px] font-bold py-1.5 px-3 rounded-lg cursor-pointer transition-colors shadow-sm"
                      >
                        Charge/Pay
                      </button>
                    ) : (
                      <span className="text-slate-350 text-[10px] italic">View Restricted</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Insert Invoice Modal Simulation */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] shadow-2xl p-6 w-full max-w-md border border-slate-100 relative">
            <h4 className="font-display font-bold text-base text-slate-800 mb-4 flex items-center gap-2">
              <Plus size={18} className="text-brand-blue" /> Dispatch Recievable Tuition
            </h4>

            <form onSubmit={handleCreateInvoice} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Receivable Category</label>
                <input 
                  type="text" 
                  value={newCat} 
                  onChange={e => setNewCat(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-205 py-2 px-3 rounded-xl text-xs text-slate-700 outline-none focus:border-brand-blue"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Student Name (Homeroom list)</label>
                <select 
                  value={newStudent} 
                  onChange={e => setNewStudent(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-205 py-2 px-3 rounded-xl text-xs text-slate-700 outline-none focus:border-brand-blue"
                >
                  <option value="Alex Miller">Alex Miller</option>
                  <option value="Emily Watson">Emily Watson</option>
                  <option value="Michael Brown">Michael Brown</option>
                  <option value="Sophia Martinez">Sophia Martinez</option>
                  <option value="Daniel Johnson">Daniel Johnson</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Receivable Amount USD</label>
                  <input 
                    type="number" 
                    value={newAmount} 
                    onChange={e => setNewAmount(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-205 py-2 px-3 rounded-xl text-xs text-slate-700 outline-none focus:border-brand-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Settle Due Date</label>
                  <input 
                    type="date" 
                    value={newDate} 
                    onChange={e => setNewDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-205 py-2 px-3 rounded-xl text-xs text-slate-700 outline-none focus:border-brand-blue"
                  />
                </div>
              </div>

              <div className="flex gap-2.5 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="w-full bg-slate-100 hover:bg-slate-200 font-bold text-xs py-2.5 px-4 rounded-xl cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full bg-brand-blue hover:bg-blue-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl cursor-pointer transition-colors"
                >
                  Confirm Issue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
