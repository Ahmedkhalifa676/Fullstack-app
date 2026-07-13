import React, { useState } from 'react';
import { useForm } from "react-hook-form";

export default function App() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [student, setstudent] = useState([]);

  const submit = (data) => {
    setstudent([...student, data]);
  };

  return (
    <div className="w-full h-dvh bg-[#080b14] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1e1b4b] via-[#080b14] to-black p-4 gap-4 flex flex-col font-sans overflow-hidden text-gray-100" dir="rtl">
      
      {/* الصف العلوي (الكروت الستة) - بدون تعديل */}
      <div className="w-full grid grid-cols-3 lg:grid-cols-6 gap-4 shrink-0">
        {/* ... الكروت كما هي ... */}
        <div className="relative group bg-blue-950/20 backdrop-blur-md border border-blue-500/30 h-24 rounded-2xl p-4 flex flex-col items-center justify-center text-white transition-all duration-500 hover:-translate-y-2 hover:border-blue-400 hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] cursor-pointer overflow-hidden">
          <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <span className="text-sm font-medium text-blue-200 mb-1 z-10">أولى إعدادي</span>
          <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-600 z-10">120</span>
        </div>
        <div className="relative group bg-emerald-950/20 backdrop-blur-md border border-emerald-500/30 h-24 rounded-2xl p-4 flex flex-col items-center justify-center text-white transition-all duration-500 hover:-translate-y-2 hover:border-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] cursor-pointer overflow-hidden">
          <div className="absolute inset-0 bg-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <span className="text-sm font-medium text-emerald-200 mb-1 z-10">تانية إعدادي</span>
          <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-emerald-600 z-10">145</span>
        </div>
        <div className="relative group bg-violet-950/20 backdrop-blur-md border border-violet-500/30 h-24 rounded-2xl p-4 flex flex-col items-center justify-center text-white transition-all duration-500 hover:-translate-y-2 hover:border-violet-400 hover:shadow-[0_0_25px_rgba(139,92,246,0.6)] cursor-pointer overflow-hidden">
          <div className="absolute inset-0 bg-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <span className="text-sm font-medium text-violet-200 mb-1 z-10">تالثة إعدادي</span>
          <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-violet-600 z-10">180</span>
        </div>
        <div className="relative group bg-rose-950/20 backdrop-blur-md border border-rose-500/30 h-24 rounded-2xl p-4 flex flex-col items-center justify-center text-white transition-all duration-500 hover:-translate-y-2 hover:border-rose-400 hover:shadow-[0_0_25px_rgba(244,63,94,0.6)] cursor-pointer overflow-hidden">
          <div className="absolute inset-0 bg-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <span className="text-sm font-medium text-rose-200 mb-1 z-10">أولى ثانوي</span>
          <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-rose-600 z-10">210</span>
        </div>
        <div className="relative group bg-amber-950/20 backdrop-blur-md border border-amber-500/30 h-24 rounded-2xl p-4 flex flex-col items-center justify-center text-white transition-all duration-500 hover:-translate-y-2 hover:border-amber-400 hover:shadow-[0_0_25px_rgba(245,158,11,0.6)] cursor-pointer overflow-hidden">
          <div className="absolute inset-0 bg-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <span className="text-sm font-medium text-amber-200 mb-1 z-10">تانية ثانوي</span>
          <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-600 z-10">195</span>
        </div>
        <div className="relative group bg-cyan-950/20 backdrop-blur-md border border-cyan-500/30 h-24 rounded-2xl p-4 flex flex-col items-center justify-center text-white transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] cursor-pointer overflow-hidden">
          <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <span className="text-sm font-medium text-cyan-200 mb-1 z-10">تالثة ثانوي</span>
          <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-cyan-600 z-10">250</span>
        </div>
      </div>

      {/* مساحة العمل السفلية */}
      <div className="flex-1 flex flex-row gap-4 min-h-0">
        
        {/* ================= النصف الأول: فورم الحجز (مع إضافة حقل المرحلة) ================= */}
        <div className="w-1/4 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 overflow-y-auto shadow-[0_8px_30px_rgb(0,0,0,0.5)] custom-scrollbar">
          <div className="mb-6 border-b border-white/10 pb-4 relative">
            <h3 className="text-xl font-bold text-cyan-400 tracking-wide drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">إضافة طالب جديد</h3>
          </div>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit(submit)}>
            <div className="grid grid-cols-1 gap-5">
              
              {/* اسم الطالب */}
              <div className="flex flex-col">
                <label className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">اسم الطالب</label>
                <input {...register("namestd", { required: "هذا الحقل مطلوب" })} type="text" placeholder="أحمد محمد..." className="w-full bg-black/30 border border-gray-700 text-white rounded-xl px-4 py-2.5 outline-none focus:bg-black/50 focus:border-cyan-500 focus:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all placeholder-gray-600"/>
                <p className="text-xs text-red-600 mt-1">{errors.namestd?.message}</p>
              </div>

              {/* ====== إضافة حقل المرحلة (جديد) ====== */}
              <div className="flex flex-col">
                <label className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">المرحلة الدراسية</label>
                <select
                  {...register("grade", { required: "يرجى اختيار المرحلة" })}
                  className="w-full bg-black/30 border border-gray-700 text-white rounded-xl px-4 py-2.5 outline-none focus:bg-black/50 focus:border-cyan-500 focus:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all"
                >
                  <option value="">اختر المرحلة</option>
                  <option value="أولى إعدادي">أولى إعدادي</option>
                  <option value="ثانية إعدادي">ثانية إعدادي</option>
                  <option value="ثالثة إعدادي">ثالثة إعدادي</option>
                  <option value="أولى ثانوي">أولى ثانوي</option>
                  <option value="ثانية ثانوي">ثانية ثانوي</option>
                  <option value="ثالثة ثانوي">ثالثة ثانوي</option>
                </select>
                <p className="text-xs text-red-600 mt-1">{errors.grade?.message}</p>
              </div>

              {/* كود الطالب */}
              <div className="flex flex-col">
                <label className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">كود الطالب</label>
                <input {...register("codestd", { required: "هذا الحقل مطلوب" })} type="text" placeholder="STU-001" className="w-full bg-black/30 border border-gray-700 text-white rounded-xl px-4 py-2.5 outline-none focus:bg-black/50 focus:border-cyan-500 focus:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all placeholder-gray-600"/>
                <p className="text-xs text-red-600 mt-1">{errors.codestd?.message}</p>
              </div>

              {/* رقم الطالب */}
              <div className="flex flex-col">
                <label className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">رقم الطالب</label>
                <input {...register("telstd", { required: "هذا الحقل مطلوب" })} type="tel" placeholder="010XXXXXXXX" dir="ltr" className="w-full bg-black/30 border border-gray-700 text-cyan-300 rounded-xl px-4 py-2.5 outline-none focus:bg-black/50 focus:border-cyan-500 focus:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all text-left placeholder-gray-600"/>
                <p className="text-xs text-red-600 mt-1">{errors.telstd?.message}</p>
              </div>

              {/* رقم ولي الأمر */}
              <div className="flex flex-col">
                <label className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">رقم ولي الأمر</label>
                <input {...register("teldad", { required: "هذا الحقل مطلوب" })} type="tel" placeholder="011XXXXXXXX" dir="ltr" className="w-full bg-black/30 border border-gray-700 text-cyan-300 rounded-xl px-4 py-2.5 outline-none focus:bg-black/50 focus:border-cyan-500 focus:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all text-left placeholder-gray-600"/>
                <p className="text-xs text-red-600 mt-1">{errors.teldad?.message}</p>
              </div>

              {/* عنوان الطالب */}
              <div className="flex flex-col">
                <label className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">عنوان الطالب</label>
                <input {...register("adress", { required: "هذا الحقل مطلوب" })} type="text" placeholder="المدينة، المنطقة" className="w-full bg-black/30 border border-gray-700 text-white rounded-xl px-4 py-2.5 outline-none focus:bg-black/50 focus:border-cyan-500 focus:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all placeholder-gray-600"/>
                <p className="text-xs text-red-600 mt-1">{errors.adress?.message}</p>
              </div>

              {/* تاريخ الحجز */}
              <div className="flex flex-col">
                <label className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">تاريخ الحجز</label>
                <input {...register("data", { required: "هذا الحقل مطلوب" })} type="datetime-local" className="w-full bg-black/30 border border-gray-700 text-white rounded-xl px-4 py-2.5 outline-none focus:bg-black/50 focus:border-cyan-500 focus:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all [color-scheme:dark]"/>
                <p className="text-xs text-red-600 mt-1">{errors.data?.message}</p>
              </div>

            </div>

            <button type="submit" className="w-full mt-4 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.7)] transition-all transform hover:scale-[1.02] active:scale-95">
              + حفظ البيانات
            </button>
          </form>
        </div>

        {/* ================= النصف الثاني: جدول الطلاب (مع إضافة عمود الصف) ================= */}
        <div className="w-3/4 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.5)]">
          <div className="mb-4 flex justify-between items-center">
            <h3 className="text-xl font-bold text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">قاعدة بيانات الطلاب</h3>
            <span className="bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 px-4 py-1.5 rounded-lg text-sm font-bold shadow-[0_0_10px_rgba(6,182,212,0.2)]">
              الأنظمة تعمل: 1100 طالب
            </span>
          </div>

          <div className="flex-1 overflow-auto rounded-xl border border-white/10 custom-scrollbar">
            <table className="w-full text-right text-sm whitespace-nowrap">
              <thead className="bg-black/60 backdrop-blur-md sticky top-0 z-10 text-gray-300 border-b border-white/10">
                <tr>
                  <th className="px-4 py-4 font-semibold tracking-wider">الاسم</th>
                  {/* ====== إضافة عمود الصف ====== */}
                  <th className="px-4 py-4 font-semibold tracking-wider">الصف</th>
                  <th className="px-4 py-4 font-semibold tracking-wider">الكود</th>
                  <th className="px-4 py-4 font-semibold tracking-wider">تليفون الطالب</th>
                  <th className="px-4 py-4 font-semibold tracking-wider">تليفون ولي الأمر</th>
                  <th className="px-4 py-4 font-semibold tracking-wider">العنوان</th>
                  <th className="px-4 py-4 font-semibold tracking-wider">تاريخ الحجز</th>
                  <th className="px-4 py-4 font-semibold tracking-wider text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {student.map((s, index) => (
                  <tr key={index}>
                    <td className="px-4 py-4">{s.namestd}</td>
                    {/* ====== عرض قيمة grade ====== */}
                    <td className="px-4 py-4">{s.grade}</td>
                    <td className="px-4 py-4">{s.codestd}</td>
                    <td className="px-4 py-4">{s.telstd}</td>
                    <td className="px-4 py-4">{s.teldad}</td>
                    <td className="px-4 py-4">{s.adress}</td>
                    <td className="px-4 py-4">{s.data}</td>
                    <td className="px-4 py-4 text-center">
                      <button className="text-red-400 hover:text-red-300">حذف</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(6,182,212,0.3); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(6,182,212,0.6); }
      ` }} />
    </div>
  );
}