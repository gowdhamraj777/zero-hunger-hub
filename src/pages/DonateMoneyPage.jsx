import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, CreditCard, ShieldCheck, CheckCircle2, QrCode, Smartphone } from 'lucide-react';
import { useFood } from '../context/FoodContext';

const presetAmounts = [500, 1000, 2000, 5000];

const DonateMoneyPage = () => {
  const { recordMonetaryDonation } = useFood();
  const [amount, setAmount] = useState(1000);
  const [name, setName] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' or 'upi'

  const handleAmountClick = (val) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleCustomChange = (e) => {
    setCustomAmount(e.target.value);
    if(e.target.value) setAmount(Number(e.target.value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Record in context
    recordMonetaryDonation({
      amount,
      donorName: name || 'Anonymous',
      method: paymentMethod
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
    }, 4000);
  };

  const handleUPIClick = (app) => {
    // Dummy redirection logic
    alert(`Redirecting to ${app} app... Please complete the payment of ₹${amount} in the app.`);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 dark:shadow-black/40 max-w-md w-full text-center border border-slate-100 dark:border-slate-700"
        >
          <div className="mx-auto h-16 w-16 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-500 rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-50 mb-2">Thank You!</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6 font-medium">
            Your generous donation of ₹{amount} has been successfully processed via {paymentMethod.toUpperCase()}. Your support helps us serve the community.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="w-full bg-slate-900 dark:bg-primary text-white py-4 rounded-2xl font-black text-lg hover:bg-slate-800 dark:hover:bg-primary-dark transition-all shadow-xl shadow-slate-900/10 dark:shadow-primary/20"
          >
            Donate Again
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="mx-auto h-16 w-16 bg-rose-100 dark:bg-rose-900/40 text-rose-500 rounded-full flex items-center justify-center mb-4 border border-rose-200 dark:border-rose-900/30">
            <Heart className="h-8 w-8" fill="currentColor" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-slate-50 tracking-tight">
            Support Our Mission
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-medium">
            Your financial support helps us cover the logistics of transporting food swiftly to those who need it most.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 dark:shadow-black/40 border border-slate-100 dark:border-slate-700 overflow-hidden"
        >
          <div className="grid md:grid-cols-5">
            
            {/* Amount Selection Area */}
            <div className="md:col-span-2 bg-slate-50 dark:bg-slate-900/50 p-6 sm:p-8 border-r border-slate-100 dark:border-slate-700">
              <h3 className="font-bold text-slate-900 dark:text-slate-50 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary text-sm font-black">1</span>
                Select Amount
              </h3>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {presetAmounts.map((val) => (
                  <button
                    key={val}
                    onClick={() => handleAmountClick(val)}
                    className={`py-4 rounded-2xl font-black text-xl transition-all border-2 ${
                      amount === val && !customAmount
                        ? 'border-primary bg-primary/10 text-primary shadow-lg shadow-primary/20'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-primary/50'
                    }`}
                  >
                    ₹{val}
                  </button>
                ))}
              </div>
              <div className="mt-4 relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 font-bold tracking-wide pl-2 group-focus-within:text-primary">₹</span>
                <input 
                  type="number" 
                  placeholder="Custom Amount"
                  value={customAmount}
                  onChange={handleCustomChange}
                  className={`w-full py-4 pl-10 pr-4 rounded-2xl border-2 outline-none font-bold text-lg transition-all ${
                    customAmount 
                      ? 'border-primary bg-primary/5 text-primary' 
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:border-primary/50'
                  }`}
                />
              </div>
              
              <div className="mt-12 p-5 bg-emerald-50 dark:bg-emerald-900/20 rounded-[1.5rem] flex items-start gap-4 border border-emerald-100 dark:border-emerald-900/30">
                <ShieldCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-xs text-emerald-800 dark:text-emerald-400 font-bold leading-relaxed">
                  Your payments are completely secure and encrypted. Transaction tokens are processed by Stripe.
                </p>
              </div>
            </div>

            {/* Payment Details Area */}
            <div className="md:col-span-3 p-6 sm:p-8 bg-white dark:bg-slate-800">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary text-sm font-black">2</span>
                  Payment Details
                </h3>
                <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
                  {['card', 'upi'].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all uppercase tracking-widest ${
                        paymentMethod === method 
                          ? 'bg-white dark:bg-slate-800 text-primary shadow-sm' 
                          : 'text-slate-500'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Donor Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Full Name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all font-bold" 
                  />
                </div>

                <AnimatePresence mode="wait">
                  {paymentMethod === 'card' ? (
                    <motion.div 
                      key="card-fields"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Card Number</label>
                        <div className="relative">
                          <input type="text" required placeholder="0000 0000 0000 0000" className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all font-mono font-bold" />
                          <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-300 dark:text-slate-600" />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Expiry</label>
                          <input type="text" required placeholder="MM/YY" className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all font-bold" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">CVC</label>
                          <input type="text" required placeholder="123" className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all font-bold" />
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="upi-fields"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 flex flex-col items-center text-center">
                        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-inner mb-4">
                          <QrCode className="h-32 w-32 text-slate-900 dark:text-slate-50" />
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Scan QR to pay securely</p>
                        <p className="text-xs font-bold text-slate-600 dark:text-slate-400 font-mono mb-6">VPA: donation@zerohunger</p>

                        <div className="w-full h-px bg-slate-200 dark:bg-slate-800 mb-6"></div>
                        
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 italic">Choose your UPI app</p>
                        <div className="grid grid-cols-3 gap-4 w-full">
                           {['GPay', 'PhonePe', 'Paytm'].map(app => (
                             <button 
                                key={app} 
                                type="button"
                                onClick={() => handleUPIClick(app)}
                                className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:border-primary transition-all hover:-translate-y-1 active:scale-95"
                              >
                                <div className="h-8 w-8 bg-slate-50 dark:bg-slate-900 p-1.5 rounded-lg flex items-center justify-center">
                                  <Smartphone className="h-full w-full text-primary" />
                                </div>
                                <span className="text-[10px] font-bold text-slate-900 dark:text-slate-50">{app}</span>
                             </button>
                           ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-6 mt-8 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between font-black text-2xl mb-8">
                  <span className="text-slate-900 dark:text-slate-50">Total</span>
                  <span className="text-primary tracking-tight">₹{amount || 0}</span>
                </div>

                <button 
                  type="submit"
                  disabled={!amount || amount <= 0}
                  className="w-full bg-slate-900 dark:bg-primary text-white py-5 rounded-2xl font-black text-xl hover:bg-slate-800 dark:hover:bg-primary-dark transition-all shadow-xl shadow-slate-900/20 dark:shadow-primary/40 flex items-center justify-center gap-3 disabled:opacity-50 hover:-translate-y-1"
                >
                  <Heart className="h-6 w-6" />
                  Donate ₹{amount || 0}
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DonateMoneyPage;
