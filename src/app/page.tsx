import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-green-500 to-green-600">
      <nav className="bg-black shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">Uwazi</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/login"
                className="text-white hover:text-orange-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
            Welcome to{" "}
            <span className="text-orange-400">Uwazi</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-white sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Your comprehensive document management and information organization platform.
          </p>
          <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
            <div className="rounded-md shadow">
              <Link
                href="/signup"
                className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-500 hover:bg-orange-600 md:py-4 md:text-lg md:px-10 transition-colors"
              >
                Get Started
              </Link>
            </div>
            <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
              <Link
                href="/about"
                className="w-full flex items-center justify-center px-8 py-3 border border-white text-base font-medium rounded-md text-white bg-transparent hover:bg-white hover:text-green-600 md:py-4 md:text-lg md:px-10 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white overflow-hidden shadow-lg rounded-lg border-l-4 border-orange-500">
              <div className="p-6">
                <h3 className="text-lg font-medium text-black">Document Management</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Organize and manage your documents with powerful search and categorization features.
                </p>
              </div>
            </div>
            <div className="bg-white overflow-hidden shadow-lg rounded-lg border-l-4 border-orange-500">
              <div className="p-6">
                <h3 className="text-lg font-medium text-black">Collaboration</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Work together with your team to build comprehensive knowledge bases.
                </p>
              </div>
            </div>
            <div className="bg-white overflow-hidden shadow-lg rounded-lg border-l-4 border-orange-500">
              <div className="p-6">
                <h3 className="text-lg font-medium text-black">Analytics</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Gain insights from your data with built-in analytics and reporting tools.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
