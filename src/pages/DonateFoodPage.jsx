import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Utensils, Clock, Users, Camera, CheckCircle2, Image as ImageIcon, X, Loader2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useFood } from '../context/FoodContext';
import { supabase } from '../supabaseClient';
import MapComponent from '../components/MapComponent';

const DonateFoodPage = () => {
  const { userProfile } = useAuth();
  const { addFood } = useFood();
  const [submitted, setSubmitted] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  
  // Local form state
  const [formData, setFormData] = useState({
    title: '',
    type: 'veg',
    servings: '',
    description: '',
    address: '',
    expiryDate: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userProfile) {
      alert("Please login as a donor to register food.");
      return;
    }

    setLoading(true);
    let imageUrl = '';

    try {
      // 1. Upload image if exists
      if (imageFile) {
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${userProfile.id}/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('assets')
          .upload(filePath, imageFile);

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('assets')
          .getPublicUrl(filePath);
        
        imageUrl = publicUrlData.publicUrl;
      }

      // 2. Insert into donations table
      const { error: insertError } = await supabase
        .from('donations')
        .insert({
          donor_id: userProfile.id,
          food_type: formData.type,
          quantity: `${formData.servings} Servings`,
          pickup_address: formData.address,
          description: formData.title,
          image_url: imageUrl,
          expiry_time: formData.expiryDate ? new Date(formData.expiryDate).toISOString() : null
        });

      if (insertError) throw insertError;

      // 3. Sync with local FoodContext for immediate Dashboard updates (Workers/NGOs)
      addFood({
        title: formData.title,
        type: formData.type,
        servings: formData.servings,
        description: formData.description,
        address: formData.address,
        pickupTime: formData.expiryDate ? new Date(formData.expiryDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'Anytime',
        image: imageUrl
      });

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          title: '',
          type: 'veg',
          servings: '',
          description: '',
          address: '',
          expiryDate: '',
        });
        setImagePreview(null);
        setImageFile(null);
      }, 5000);

    } catch (err) {
      console.error('Error submitting food donation:', err);
      alert(`Error: ${err.message || 'Something went wrong while registering food.'}`);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-slate-900 flex items-center justify-center px-4 transition-colors duration-300">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl max-w-md w-full text-center border dark:border-slate-700"
        >
          <div className="mx-auto h-16 w-16 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50 mb-2">Donation Registered!</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6 font-medium">
            Thank you for your generosity. A worker will see your donation on their dashboard immediately.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-dark transition-all shadow-md"
          >
            Donate More Food
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
            Register Extra Food
          </h1>
          <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">
            Fill in the details below. Our volunteers will pick it up and deliver it to those in need.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 flex items-center gap-2 border-b dark:border-slate-700 pb-2">
                  <Utensils className="h-5 w-5 text-primary" />
                  Food Details
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Food Description</label>
                    <input 
                      type="text" 
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="e.g. Freshly cooked Dosa and Sambar" 
                      className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Food Type</label>
                    <select 
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    >
                      <option value="veg">Vegetarian</option>
                      <option value="nonveg">Non-Vegetarian</option>
                      <option value="vegan">Vegan</option>
                      <option value="baked">Baked Goods</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                      <Users className="h-4 w-4" /> Serves (Approx. People)
                    </label>
                    <input 
                      type="number" 
                      name="servings"
                      value={formData.servings}
                      onChange={handleInputChange}
                      min="1"
                      placeholder="e.g. 5" 
                      className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Photo Upload (Gallery/Cam)</label>
                    <input 
                      type="file" 
                      accept="image/*" 
                      capture="environment" // Hint for mobile camera
                      className="hidden" 
                      ref={fileInputRef}
                      onChange={handleImageChange}
                    />
                    
                    {!imagePreview ? (
                      <button 
                        type="button" 
                        onClick={triggerFileInput}
                        className="w-full px-4 py-2.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all flex items-center justify-center gap-2"
                      >
                        <Camera className="h-4 w-4" /> Take a Photo
                      </button>
                    ) : (
                      <div className="relative w-full h-11 rounded-xl overflow-hidden border border-primary/30 flex items-center px-4 bg-primary/5 dark:bg-primary/10">
                        <ImageIcon className="h-4 w-4 text-primary mr-2" />
                        <span className="text-xs font-semibold text-primary truncate flex-grow">Image Captured Successfully</span>
                        <button 
                          onClick={() => setImagePreview(null)}
                          className="p-1 hover:bg-primary/20 rounded-full transition-colors"
                        >
                          <X className="h-4 w-4 text-primary" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {imagePreview && (
                   <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-2 text-center"
                   >
                     <img src={imagePreview} alt="Food capture" className="mx-auto h-32 w-auto rounded-lg shadow-md border-2 border-primary/20 aspect-video object-cover" />
                   </motion.div>
                )}
              </div>

              <div className="space-y-4 pt-4">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 flex items-center gap-2 border-b dark:border-slate-700 pb-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Pickup Information
                </h3>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Complete Address</label>
                  <textarea 
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    rows="3" 
                    placeholder="Enter your exact door number, street, and landmark..." 
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                    required
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                    <Clock className="h-4 w-4" /> Ready for Pickup Until (Expiry)
                  </label>
                  <input 
                    type="datetime-local" 
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    className="w-full sm:w-1/2 px-4 py-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div className="pt-4 text-center sm:text-left">
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-10 py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/30 hover:bg-primary-dark hover:shadow-primary/50 transition-all focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-75 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Registering...
                    </>
                  ) : 'Register Food Now'}
                </button>
              </div>
            </form>
          </motion.div>

          {/* Guidelines */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-emerald-500" />
                Select on Map
              </h3>
              
              <div className="w-full h-[450px] bg-slate-100 dark:bg-slate-900 rounded-xl border-2 border-slate-200 dark:border-slate-700 overflow-hidden relative group">
                <MapComponent center={[11.6643, 78.1460]} zoom={14} />
                <div className="absolute top-4 right-4 z-[400] bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm border border-slate-200 dark:border-slate-700 text-[10px] font-black text-primary uppercase">
                   Live GPS
                </div>
              </div>
            </div>

            <div className="bg-orange-50 dark:bg-orange-900/10 rounded-2xl border border-orange-100 dark:border-orange-900/30 p-6">
              <h4 className="font-bold text-orange-800 dark:text-orange-400 mb-2">Safety Priority</h4>
              <ul className="text-sm text-orange-700 dark:text-orange-300/80 space-y-2 list-disc list-inside">
                <li>Ensure food is fresh and properly packed.</li>
                <li>Prefer using non-plastic food grade packing.</li>
                <li>Separate veg and non-veg items clearly.</li>
                <li>Upload an actual image to help volunteers.</li>
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default DonateFoodPage;
