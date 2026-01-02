import React from "react";
 
const Register = ({ openLogin }) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>
 
        <form>
          <div className="mb-4">
            <label className="block text-gray-700">Name</label>
            <input
              type="text"
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>
 
          <div className="mb-4">
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>
 
          <div className="mb-4">
            <label className="block text-gray-700">Password</label>
            <input
              type="password"
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>
 
          <div className="mb-4">
            <label className="block text-gray-700">Confirm Password</label>
            <input
              type="password"
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>
 
          <div className="mb-4">
            <button
              type="submit"
              className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition"
            >
              Register
            </button>
          </div>
        </form>
 
        <div className="text-center">
          <span className="text-gray-700">Already have an account? </span>
          <button
            className="text-red-500 hover:underline"
            onClick={openLogin}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
};
 
export default Register;
 
 