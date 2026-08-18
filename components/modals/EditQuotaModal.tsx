'use client';

import React, { useState } from 'react';
import { X, SlidersHorizontal, AlertTriangle, Check } from 'lucide-react';
import { useMizan } from '@/context/MizanContext';
import { Device, HouseholdQuota } from '@/types/mizan';

interface QuotaFormProps {
  isDevice: boolean;
  targetDevice?: Device;
  householdQuota: HouseholdQuota;
  onSave: (params: {
    type: 'household' | 'device';
    deviceId?: string;
    totalGB: number;
    period: 'monthly' | 'weekly';
    firstAlertPercent: number;
    secondAlertPercent: number;
  }) => void;
  onCancel: () => void;
}

function QuotaForm({ isDevice, targetDevice, householdQuota, onSave, onCancel }: QuotaFormProps) {
  const [quotaValue, setQuotaValue] = useState<number>(() => {
    if (isDevice && targetDevice) return targetDevice.allowedQuotaGB;
    return householdQuota.totalGB;
  });
  const [unit, setUnit] = useState<'GB' | 'MB'>('GB');
  const [period, setPeriod] = useState<'monthly' | 'weekly'>(() => {
    if (isDevice) return 'monthly';
    return householdQuota.period;
  });
  const [firstAlert, setFirstAlert] = useState<number>(() => {
    if (isDevice) return 85;
    return householdQuota.firstAlertPercent;
  });
  const [secondAlert, setSecondAlert] = useState<number>(() => {
    if (isDevice) return 95;
    return householdQuota.secondAlertPercent;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const effectiveGB = unit === 'MB' ? quotaValue / 1024 : quotaValue;
    onSave({
      type: isDevice ? 'device' : 'household',
      deviceId: targetDevice?.id,
      totalGB: effectiveGB,
      period,
      firstAlertPercent: firstAlert,
      secondAlertPercent: secondAlert,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-right">
      {/* Quota Value & Unit */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-[#151515] block">
          قيمة الحصة المسموحة
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            step="0.1"
            min="1"
            max="2000"
            required
            value={quotaValue}
            onChange={(e) => setQuotaValue(parseFloat(e.target.value) || 0)}
            className="flex-1 bg-[#F6F7F2] border border-[#E3E5DC] focus:border-[#151515] focus:bg-[#FFFDF8] rounded-[18px] px-4 py-3 text-lg font-bold text-[#151515] outline-none transition-all"
          />
          <div className="flex bg-[#F6F7F2] border border-[#E3E5DC] rounded-[18px] p-1">
            <button
              type="button"
              onClick={() => setUnit('GB')}
              className={`px-4 py-2 rounded-[14px] text-xs font-bold transition-all ${
                unit === 'GB' ? 'bg-[#151515] text-[#FFFDF8]' : 'text-[#777A72]'
              }`}
            >
              جيجابايت (GB)
            </button>
            <button
              type="button"
              onClick={() => setUnit('MB')}
              className={`px-4 py-2 rounded-[14px] text-xs font-bold transition-all ${
                unit === 'MB' ? 'bg-[#151515] text-[#FFFDF8]' : 'text-[#777A72]'
              }`}
            >
              ميجابايت (MB)
            </button>
          </div>
        </div>
      </div>

      {/* Quota Period */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-[#151515] block">
          دورة إعادة الضبط (فترة الحصة)
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setPeriod('monthly')}
            className={`py-3 px-4 rounded-[18px] border text-xs font-bold transition-all text-center flex items-center justify-center gap-2 ${
              period === 'monthly'
                ? 'bg-[#E7F5C8] border-[#C8F24A] text-[#151515]'
                : 'bg-[#F6F7F2] border-[#E3E5DC] text-[#777A72]'
            }`}
          >
            {period === 'monthly' && <Check className="w-3.5 h-3.5" />}
            شهرياً (يوم 1 من كل شهر)
          </button>
          <button
            type="button"
            onClick={() => setPeriod('weekly')}
            className={`py-3 px-4 rounded-[18px] border text-xs font-bold transition-all text-center flex items-center justify-center gap-2 ${
              period === 'weekly'
                ? 'bg-[#E7F5C8] border-[#C8F24A] text-[#151515]'
                : 'bg-[#F6F7F2] border-[#E3E5DC] text-[#777A72]'
            }`}
          >
            {period === 'weekly' && <Check className="w-3.5 h-3.5" />}
            أسبوعياً (كل يوم سبت)
          </button>
        </div>
      </div>

      {/* Alert Thresholds */}
      <div className="p-4 bg-[#F6F7F2] border border-[#E3E5DC] rounded-[22px] space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-[#151515]">
          <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />
          <span>مستويات التنبيه التلقائي للمستخدم</span>
        </div>

        {/* Alert 1 */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-[#777A72]">
            <span>نسبة التنبيه الأولى (تحذير اقتراب)</span>
            <span className="font-bold text-[#151515]">{firstAlert}%</span>
          </div>
          <input
            type="range"
            min="50"
            max="90"
            step="5"
            value={firstAlert}
            onChange={(e) => setFirstAlert(parseInt(e.target.value))}
            className="w-full accent-[#151515] bg-[#E3E5DC] h-2 rounded-lg cursor-pointer"
          />
        </div>

        {/* Alert 2 */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-[#777A72]">
            <span>نسبة التنبيه الثانية (خطر الإيقاف)</span>
            <span className="font-bold text-[#C0392B]">{secondAlert}%</span>
          </div>
          <input
            type="range"
            min="90"
            max="100"
            step="1"
            value={secondAlert}
            onChange={(e) => setSecondAlert(parseInt(e.target.value))}
            className="w-full accent-[#C0392B] bg-[#E3E5DC] h-2 rounded-lg cursor-pointer"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3 pt-2">
        <button
          id="save-quota-modal-btn"
          type="submit"
          className="flex-1 py-3.5 px-6 rounded-[18px] bg-[#151515] text-[#FFFDF8] hover:bg-[#C8F24A] hover:text-[#151515] font-bold text-sm transition-all shadow-sm"
        >
          حفظ التعديل
        </button>
        <button
          id="cancel-quota-modal-btn"
          type="button"
          onClick={onCancel}
          className="py-3.5 px-6 rounded-[18px] bg-[#F6F7F2] border border-[#E3E5DC] hover:bg-[#E3E5DC] text-[#151515] font-bold text-sm transition-all"
        >
          إلغاء
        </button>
      </div>
    </form>
  );
}

export default function EditQuotaModal() {
  const { 
    editQuotaModalOpen, 
    closeEditQuotaModal, 
    editQuotaTarget, 
    householdQuota, 
    updateQuota 
  } = useMizan();

  if (!editQuotaModalOpen) return null;

  const isDevice = editQuotaTarget?.type === 'device';
  const targetDevice = editQuotaTarget?.device;

  const handleSave = (params: {
    type: 'household' | 'device';
    deviceId?: string;
    totalGB: number;
    period: 'monthly' | 'weekly';
    firstAlertPercent: number;
    secondAlertPercent: number;
  }) => {
    updateQuota(params);
    closeEditQuotaModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div 
        className="bg-[#FFFDF8] border border-[#E3E5DC] w-full max-w-lg rounded-[28px] shadow-2xl p-6 sm:p-8 space-y-6 animate-in zoom-in-95 duration-150"
        id="edit-quota-modal"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#E3E5DC]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-[16px] bg-[#C8F24A] text-[#151515] flex items-center justify-center">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div className="flex flex-col text-right">
              <h3 className="text-xl font-bold text-[#151515]">
                {isDevice ? `تعديل حصة (${targetDevice?.name})` : 'تعديل الحصة المنزلية العامة'}
              </h3>
              <p className="text-xs text-[#777A72]">
                {isDevice 
                  ? `الاستهلاك الحالي للجهاز: ${targetDevice?.usedGB} جيجابايت` 
                  : `الاستهلاك الحالي للمنزل: ${householdQuota.usedGB} جيجابايت`}
              </p>
            </div>
          </div>

          <button
            onClick={closeEditQuotaModal}
            className="p-2 rounded-[14px] text-[#777A72] hover:text-[#151515] hover:bg-[#F6F7F2] transition-colors"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form with key for fresh initial state */}
        <QuotaForm
          key={isDevice ? `dev-${targetDevice?.id}` : 'household-form'}
          isDevice={isDevice}
          targetDevice={targetDevice}
          householdQuota={householdQuota}
          onSave={handleSave}
          onCancel={closeEditQuotaModal}
        />
      </div>
    </div>
  );
}

