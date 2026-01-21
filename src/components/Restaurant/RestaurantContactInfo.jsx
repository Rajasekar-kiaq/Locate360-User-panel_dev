import React from "react";
import { useNavigate } from "react-router-dom";

export const RestaurantContactInfo = () => {
  const navigate = useNavigate();

  return (
    <div className=" mx-auto p-6 bg-white rounded-xl shadow-xl">
      <h2 className="text-xl font-bold  mb-4">
        <i class="ri-phone-line"></i> Contact Information
      </h2>
      <div className="space-y-4 mb-6 p-4">
        <div>
          <p className="font-medium">
            <i class="ri-phone-line"></i> Phone
          </p>
          <p className="text-gray-700 p-2 cursor-pointer">+1 234-567-8900</p>
        </div>
        <div>
          <p className="font-medium">
            <i class="ri-map-pin-line"></i> Address
          </p>
          <p className="text-gray-700 p-2 cursor-pointer">123 Main Street, Downtown</p>
        </div>
        <div>
          <p className="font-medium">
            <i class="ri-global-line"></i> Website
          </p>
          <p className="text-blue-600 cursor-pointer hover:underline p-2">
            Visit Website
          </p>
        </div>
        <hr className="text-gray-200" />
      </div>

      <h2 className="text-xl font-bold mb-4">
        <i class="ri-time-line"></i> Business Hours
      </h2>
      <table className="w-full border-gray-200">
        <tbody>
          <tr className="hover:bg-gray-100 hover:font-semibold bg-rounded-2xl">
            <td className="py-2 text-gray-700">Monday</td>
            <td className="py-2 text-right text-gray-700">
              10:00 AM - 10:00 PM
            </td>
          </tr>

          <tr className="hover:bg-gray-100 hover:font-semibold bg-rounded-2xl">
            <td className="py-2 text-gray-700">Tuesday</td>
            <td className="py-2 text-right text-gray-700">
              10:00 AM - 10:00 PM
            </td>
          </tr>

          <tr className="hover:bg-gray-100 hover:font-semibold bg-rounded-2xl">
            <td className="py-2 text-gray-700">Wednesday</td>
            <td className="py-2 text-right text-gray-700">
              10:00 AM - 10:00 PM
            </td>
          </tr>

          <tr className="hover:bg-gray-100 hover:font-semibold bg-rounded-2xl">
            <td className="py-2 text-gray-700">Thursday</td>
            <td className="py-2 text-right">
              10:00 AM - 10:00 PM
            </td>
          </tr>

          <tr className="hover:bg-gray-100 hover:font-semibold bg-rounded-2xl">
            <td className="py-2 text-gray-700">Friday</td>
            <td className="py-2 text-right text-gray-700">
              10:00 AM - 11:00 PM
            </td>
          </tr>

          <tr className="hover:bg-gray-100 hover:font-semibold bg-rounded-2xl">
            <td className="py-2 text-gray-700">Saturday</td>
            <td className="py-2 text-right text-gray-700">
              10:00 AM - 11:00 PM
            </td>
          </tr>

          <tr className="hover:bg-gray-100 hover:font-semibold bg-rounded-2xl">
            <td className="py-2 text-gray-700">Sunday</td>
            <td className="py-2 text-right text-gray-700">
              10:00 AM - 09:00 PM
            </td>
          </tr>
        </tbody>
      </table>
      <br />
      <hr className="text-gray-200" />

      <h2 className="text-xl font-bold mt-8 mb-2">Follow Us</h2>

      <div className="flex space-x-4 text-sm">
        <button className="p-2 border rounded-full cursor-pointer" onClick={()=>navigate('https://www.facebook.com/')}>
          <i class="ri-facebook-circle-line"></i>
        </button>

        <button className="p-2 border rounded-full cursor-pointer" onClick={()=>navigate('https://x.com/')}>
          <i class="ri-twitter-line"></i>
        </button>

        <button className="p-2 border rounded-full cursor-pointer" onClick={()=>navigate('https://www.instagram.com/')}>
          <i class="ri-instagram-line"></i>
        </button>
      </div>
    </div>
  );
};
