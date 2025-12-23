import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 px-5 pt-2 pb-5 border border-sky-400 ">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
        
      
        <div>
          <div className="flex items-center gap-2 mb-3">
            <img
            src="/Images/icon.png"
             alt="logo"
             className="w-8 h-8 p-1 rounded-full bg-gray-100" />
            <h2 className="text-2xl font-semibold">Locate 360</h2>
          </div>
          <p className="text-sm leading-6">
            Your trusted local business directory connecting communities with
            quality services since 2020.
          </p>

        
          <div className="flex gap-4 mt-4">
               <img src="public/facebook.png" alt="facebook"
                     className="w-6 hover:opacity-100 opacity-70 cursor-pointer transition" />
               <img src="public/twitter.png" alt="twitter"
                     className="w-6 hover:opacity-100 opacity-70 cursor-pointer transition" />
               <img src="public/instagram.png" alt="instagram"
                     className="w-6 hover:opacity-100 opacity-70 cursor-pointer transition" />
               <img src="public/ideed.png" alt="linkedin"
                     className="w-6 hover:opacity-100 opacity-70 cursor-pointer transition" />
            </div>
        </div>

      
        <div>
          <h3 className="font-semibold text-white mb-3">Company</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Press</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-3">For Business</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Add Business</li>
            <li className="hover:text-white cursor-pointer">Advertise</li>
            <li className="hover:text-white cursor-pointer">Business Login</li>
            <li className="hover:text-white cursor-pointer">Pricing</li>
          </ul>
        </div>

      
        <div>
          <h3 className="font-semibold text-white mb-3">Support</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Help Center</li>
            <li className="hover:text-white cursor-pointer">Contact Us</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">Terms of Service</li>
          </ul>
        </div>
      </div>

    
      <div className="border-t border-gray-700 mt-10 pt-6 flex justify-between text-xs text-gray-400 flex-wrap">
        <p>© 2025 LocalFind. All rights reserved.</p>
        <div className="flex gap-6">
          <p className="cursor-pointer hover:text-white">Privacy</p>
          <p className="cursor-pointer hover:text-white">Terms</p>
          <p className="cursor-pointer hover:text-white">Cookies</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer