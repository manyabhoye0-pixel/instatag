import React from 'react';
import { X, Check, Zap, Users, Heart, MessageCircle, Crown, ShieldCheck } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const PremiumModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
       <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity duration-300" onClick={onClose} />
       <div className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto animate-fade-in-up">
         {/* Close Button */}
         <button 
           onClick={onClose}
           className="absolute top-6 right-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors z-10"
         >
           <X size={20} className="text-gray-500" />
         </button>

         <div className="p-8 md:p-12">
           <div className="text-center mb-10">
             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-700 font-bold text-sm mb-6 border border-amber-200 shadow-sm">
               <Crown size={14} className="fill-amber-700" />
               PREMIUM SERVICES
             </div>
             <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
               Skyrocket Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">Organic Growth</span>
             </h2>
             <p className="text-lg text-gray-500 max-w-2xl mx-auto">
               Trusted by influencers. Get real followers, likes, and comments from active users. No bots, just results.
             </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             
             {/* Deal 1: 500 Followers (Featured) */}
             <div className="relative group lg:col-span-1 lg:row-span-2 flex">
               <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-600 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
               <div className="relative w-full bg-white border-2 border-amber-100 rounded-3xl p-8 flex flex-col shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                 <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-bold px-4 py-1.5 rounded-bl-2xl rounded-tr-2xl uppercase tracking-wider shadow-md">
                   Best Value
                 </div>
                 <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-orange-50 rounded-2xl flex items-center justify-center mb-6 text-amber-600 shadow-inner">
                   <Users size={28} />
                 </div>
                 <h3 className="text-2xl font-bold text-gray-900">Weekly Growth Pro</h3>
                 <p className="text-gray-500 mt-2 font-medium">For serious creators wanting rapid growth.</p>
                 <div className="my-8 flex items-baseline gap-1">
                   <span className="text-5xl font-extrabold text-gray-900 tracking-tight">$20</span>
                   <span className="text-gray-400 font-medium">/week</span>
                 </div>
                 <ul className="space-y-4 mb-8 flex-1">
                   <li className="flex items-start gap-3 text-gray-700 font-medium">
                     <Check size={20} className="text-amber-500 flex-shrink-0 mt-0.5" />
                     <span>500 Organic Followers</span>
                   </li>
                   <li className="flex items-start gap-3 text-gray-700 font-medium">
                     <Check size={20} className="text-amber-500 flex-shrink-0 mt-0.5" />
                     <span>High Retention Rate</span>
                   </li>
                   <li className="flex items-start gap-3 text-gray-700 font-medium">
                     <Check size={20} className="text-amber-500 flex-shrink-0 mt-0.5" />
                     <span>Priority Support</span>
                   </li>
                 </ul>
                 <a 
                   href="https://buy.stripe.com/9B6fZj8rl0cR34x1jRaR20c"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="block w-full py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white text-center font-bold rounded-xl hover:shadow-lg hover:from-black hover:to-gray-900 transition-all active:scale-[0.98]"
                 >
                   Get 500 Followers Now
                 </a>
               </div>
             </div>

             {/* Deal 2: 100 Followers */}
             <div className="bg-white border border-gray-100 rounded-3xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
               <div className="flex justify-between items-start mb-4">
                 <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600">
                   <Users size={24} />
                 </div>
                 <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded-lg">Starter</span>
               </div>
               <h3 className="text-lg font-bold text-gray-900">Weekly Starter</h3>
               <div className="my-3 flex items-baseline gap-1">
                 <span className="text-3xl font-bold text-gray-900">$11</span>
                 <span className="text-gray-400 text-sm">/week</span>
               </div>
               <p className="text-sm text-gray-500 mb-6 leading-relaxed">Perfect for new accounts. Get 100 organic followers every week safely.</p>
               <a 
                   href="https://buy.stripe.com/bJecN78rl3p30Wp6EbaR20b"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="block w-full py-3 bg-purple-600 text-white font-bold rounded-xl text-center hover:bg-purple-700 shadow-md hover:shadow-purple-200 transition-all"
                 >
                   Buy Starter Pack
               </a>
             </div>

             {/* Deal 3: 100 Likes */}
             <div className="bg-white border border-gray-100 rounded-3xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
               <div className="flex justify-between items-start mb-4">
                 <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-600">
                   <Heart size={24} />
                 </div>
                 <span className="bg-pink-100 text-pink-700 text-xs font-bold px-2 py-1 rounded-lg">Popular</span>
               </div>
               <h3 className="text-lg font-bold text-gray-900">Likes Boost</h3>
               <div className="my-3">
                 <span className="text-3xl font-bold text-gray-900">$5.60</span>
               </div>
               <p className="text-sm text-gray-500 mb-6 leading-relaxed">Instant credibility. 100 high-quality organic likes on your latest post.</p>
               <a 
                   href="https://buy.stripe.com/6oU3cxgXR1gV9sV0fNaR20d"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="block w-full py-3 bg-pink-500 text-white font-bold rounded-xl text-center hover:bg-pink-600 shadow-md hover:shadow-pink-200 transition-all"
                 >
                   Get 100 Likes
               </a>
             </div>

             {/* Deal 4: Comments */}
             <div className="bg-white border border-gray-100 rounded-3xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
               <div className="flex justify-between items-start mb-4">
                 <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                   <MessageCircle size={24} />
                 </div>
               </div>
               <h3 className="text-lg font-bold text-gray-900">Comments Pack</h3>
               <div className="my-3">
                 <span className="text-3xl font-bold text-gray-900">$6.70</span>
               </div>
               <p className="text-sm text-gray-500 mb-6 leading-relaxed">Spark conversations with 100 relevant organic comments.</p>
               <a 
                   href="https://buy.stripe.com/cNi6oJfTNcZDdJbbYvaR20e"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="block w-full py-3 bg-blue-500 text-white font-bold rounded-xl text-center hover:bg-blue-600 shadow-md hover:shadow-blue-200 transition-all"
                 >
                   Get Comments
               </a>
             </div>

             {/* Deal 5: Custom */}
             <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
               <div>
                 <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-4 text-white backdrop-blur-sm">
                   <Zap size={24} />
                 </div>
                 <h3 className="text-xl font-bold">Custom Order</h3>
                 <p className="text-gray-300 mt-2 mb-4 text-sm leading-relaxed">Need a specific amount? Tailor your follower package. Minimum quantity of 1 allowed.</p>
               </div>
               <a 
                   href="https://buy.stripe.com/4gMaEZbDx9Nr7kN3rZaR20f"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="block w-full py-3 bg-white text-gray-900 font-bold rounded-xl text-center hover:bg-gray-100 transition-colors shadow-lg"
                 >
                   Customize Plan
               </a>
             </div>

           </div>
           
           <div className="mt-10 pt-8 border-t border-gray-100 text-center">
             <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6 text-sm text-gray-400">
               <span className="flex items-center gap-2">
                 <ShieldCheck size={16} className="text-green-500" />
                 Secure Stripe Checkout
               </span>
               <span className="hidden md:inline">•</span>
               <span>Instant Delivery</span>
               <span className="hidden md:inline">•</span>
               <span>24/7 Support</span>
             </div>
           </div>
         </div>
       </div>
    </div>
  );
};

export default PremiumModal;
