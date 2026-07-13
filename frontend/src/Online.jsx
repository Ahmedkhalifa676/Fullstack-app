import React, { useState, useEffect } from 'react';

export default function ElectricalStoreCRUD() {
  // 1. States for Form Inputs (البيانات الأساسية)
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [taxes, setTaxes] = useState('');
  const [customs, setCustoms] = useState('');
  const [discount, setDiscount] = useState('');
  const [total, setTotal] = useState(0);
  const [category, setCategory] = useState('');

  // 2. State for Storing All Products (المخزن)
  const [products, setProducts] = useState([]);

  // 3. State for Update Mode (لمعرفة هل نحن في حالة إضافة أم تعديل)
  const [isUpdateMode, setIsUpdateMode] = useState(false);
  const [updateId, setUpdateId] = useState(null);

  // حساب الإجمالي تلقائياً كلما تغيرت الأرقام (React Effect)
  useEffect(() => {
    // نحول القيم النصية إلى أرقام، وإذا كانت فارغة نعتبرها 0
    const result = (+price || 0) + (+taxes || 0) + (+customs || 0) - (+discount || 0);
    setTotal(result > 0 ? result : 0);
  }, [price, taxes, customs, discount]);

  // ==========================================
  // الدوال التي ستتدرب على كتابة الكود بداخلها:
  // ==========================================

  // دالة الإضافة (Create)
  const handleCreateOrUpdate = (e) => {
    e.preventDefault();
    
    // 💡 تدريب: اكتب هنا كود إضافة منتج جديد إلى المصفوفة (products)
    // 💡 وإذا كان isUpdateMode يساوي true، اكتب كود التعديل بدلاً من الإضافة
    
    console.log("سيتم حفظ المنتج:", { title, price, taxes, customs, discount, total, category });
  };

  // دالة الحذف (Delete)
  const handleDelete = (id) => {
    // 💡 تدريب: اكتب هنا كود تصفية المصفوفة (filter) لحذف المنتج
    console.log("سيتم حذف المنتج رقم:", id);
  };

  // دالة التجهيز للتعديل (Update)
  const prepareUpdate = (product) => {
    // 💡 تدريب: اكتب هنا كود أخذ بيانات المنتج ووضعها في حقول الإدخال (Inputs)
    // وتغيير زر الإضافة ليصبح زر تعديل
    console.log("سيتم نقل بيانات هذا المنتج للحقول لتعديله:", product);
  };

  return (
    <div className='min-h-screen bg-slate-100 font-sans p-6 dir-rtl'>
      <div className='max-w-6xl mx-auto space-y-6'>
        
        {/* رأس الصفحة (Header) */}
        <div className='text-center space-y-2 mb-8'>
          <h1 className='text-4xl font-extrabold text-slate-800 uppercase tracking-wide'>
            Electro<span className='text-blue-600'>Store</span>
          </h1>
          <p className='text-slate-500 font-medium'>نظام إدارة مخازن الأدوات الكهربائية (CRUD)</p>
        </div>

        {/* قسم إدخال البيانات (Form) */}
        <div className='bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200'>
          <form onSubmit={handleCreateOrUpdate} className='space-y-6'>
            
            {/* اسم المنتج */}
            <input 
              type="text" 
              placeholder='اسم المنتج (مثال: ثلاجة توشيبا 16 قدم)' 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className='w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all'
            />

            {/* الحسابات (السعر، الضريبة، الجمارك، الخصم، الإجمالي) */}
            <div className='grid grid-cols-2 md:grid-cols-5 gap-4'>
              <input 
                type="number" placeholder='السعر' value={price} onChange={(e) => setPrice(e.target.value)}
                className='w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all'
              />
              <input 
                type="number" placeholder='الضرائب' value={taxes} onChange={(e) => setTaxes(e.target.value)}
                className='w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all'
              />
              <input 
                type="number" placeholder='الجمارك' value={customs} onChange={(e) => setCustoms(e.target.value)}
                className='w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all'
              />
              <input 
                type="number" placeholder='الخصم' value={discount} onChange={(e) => setDiscount(e.target.value)}
                className='w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all'
              />
              
              {/* مربع الإجمالي (للقراءة فقط - يتغير لونه حسب القيمة) */}
              <div className={`flex items-center justify-center rounded-xl font-bold text-white transition-colors ${total > 0 ? 'bg-emerald-500' : 'bg-rose-500'}`}>
                الإجمالي: {total} ج.م
              </div>
            </div>

            {/* القسم / التصنيف */}
            <input 
              type="text" 
              placeholder='القسم (مثال: أجهزة منزلية)' 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className='w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all'
            />

            {/* زر الحفظ / التعديل */}
            <button 
              type='submit'
              className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-all active:scale-[0.99] ${isUpdateMode ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-200' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'}`}
            >
              {isUpdateMode ? 'تحديث بيانات المنتج' : 'إضافة المنتج للمخزن'}
            </button>

          </form>
        </div>

        {/* قسم عرض البيانات (الجدول) */}
        <div className='bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden'>
          <div className='overflow-x-auto'>
            <table className='w-full text-center border-collapse'>
              <thead>
                <tr className='bg-slate-800 text-white text-sm uppercase tracking-wider'>
                  <th className='p-4 font-medium'>ID</th>
                  <th className='p-4 font-medium'>المنتج</th>
                  <th className='p-4 font-medium'>السعر</th>
                  <th className='p-4 font-medium'>الضرائب</th>
                  <th className='p-4 font-medium'>الجمارك</th>
                  <th className='p-4 font-medium'>الخصم</th>
                  <th className='p-4 font-medium'>الإجمالي</th>
                  <th className='p-4 font-medium'>القسم</th>
                  <th className='p-4 font-medium'>تعديل</th>
                  <th className='p-4 font-medium'>حذف</th>
                </tr>
              </thead>
              <tbody className='text-slate-700'>
                
                {/* 💡 تدريب: استبدل هذا السطر الوهمي بدالة products.map لعرض المنتجات الحقيقية */}
                
                <tr className='border-b border-slate-100 hover:bg-slate-50 transition-colors'>
                  <td className='p-4'>1</td>
                  <td className='p-4 font-semibold'>غسالة ال جي 9 كيلو</td>
                  <td className='p-4'>15000</td>
                  <td className='p-4'>1500</td>
                  <td className='p-4'>500</td>
                  <td className='p-4'>1000</td>
                  <td className='p-4 font-bold text-emerald-600'>16000</td>
                  <td className='p-4'>أجهزة منزلية</td>
                  <td className='p-4'>
                    <button 
                      onClick={() => prepareUpdate({/* تمرير بيانات المنتج هنا */})}
                      className='bg-amber-100 text-amber-700 hover:bg-amber-200 px-4 py-1.5 rounded-md text-sm font-medium transition-colors'>
                      تعديل
                    </button>
                  </td>
                  <td className='p-4'>
                    <button 
                      onClick={() => handleDelete(1)}
                      className='bg-rose-100 text-rose-700 hover:bg-rose-200 px-4 py-1.5 rounded-md text-sm font-medium transition-colors'>
                      حذف
                    </button>
                  </td>
                </tr>

                {/* رسالة تظهر إذا كان المخزن فارغاً */}
                {products.length === 0 && (
                  <tr>
                    <td colSpan="10" className="p-8 text-center text-slate-400 font-medium">
                      المخزن فارغ حالياً. قم بإضافة منتجات جديدة!
                    </td>
                  </tr>
                )}
                
              </tbody>
            </table>
          </div>
        </div>
        
      </div>
    </div>
  );
}