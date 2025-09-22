export default function NotFound() {
return (
  <div className="flex flex-col items-center justify-center h-screen text-center bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364]">

    <h1 className="text-4xl font-bold animate-bounce text-black">Page Not Found</h1>

          <p className="mt-4 text-gray-600">Oops! The page you’re looking for doesn’t exist.</p>
                    <a
                    href="/"
                    className="mt-6 px-4 py-2 bg-black text-white rounded-xl hover:bg-blue-700 animate-pulse"
                    >
                    Go Back Home
          </a>
  </div>
);
}
