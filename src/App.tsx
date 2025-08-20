import React from 'react';
import { Search, Mic, Camera, MoreVertical, User } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white font-arial">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <div className="flex items-center space-x-8 w-full">
          <div className="text-2xl font-normal text-gray-700">
            <span className="text-blue-500">G</span>
            <span className="text-red-500">o</span>
            <span className="text-yellow-500">o</span>
            <span className="text-blue-500">g</span>
            <span className="text-green-500">l</span>
            <span className="text-red-500">e</span>
          </div>
          
          {/* Search Bar */}
          <div className="flex-1 mx-8">
            <div className="relative flex items-center bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-shadow">
              <Search className="w-4 h-4 text-gray-400 mr-3" />
              <input 
                type="text" 
                value="Who deserves to be the next Google Student Ambassador 2025?"
                readOnly
                className="flex-1 text-base text-gray-800 bg-transparent outline-none"
              />
              <div className="flex items-center space-x-3 ml-3">
                <Mic className="w-4 h-4 text-gray-400 cursor-pointer hover:text-gray-600" />
                <Camera className="w-4 h-4 text-gray-400 cursor-pointer hover:text-gray-600" />
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-4 flex-shrink-0">
          <MoreVertical className="w-5 h-5 text-gray-600 cursor-pointer" />
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="flex items-center space-x-8 px-6 py-3 border-b border-gray-100">
        <a href="#" className="text-blue-600 text-sm border-b-2 border-blue-600 pb-3">All</a>
        <a href="#" className="text-gray-600 text-sm hover:text-gray-800 pb-3">Images</a>
        <a href="#" className="text-gray-600 text-sm hover:text-gray-800 pb-3">Videos</a>
        <a href="#" className="text-gray-600 text-sm hover:text-gray-800 pb-3">News</a>
        <a href="#" className="text-gray-600 text-sm hover:text-gray-800 pb-3">Shopping</a>
        <a href="#" className="text-gray-600 text-sm hover:text-gray-800 pb-3">More</a>
        <div className="ml-auto">
          <a href="#" className="text-gray-600 text-sm hover:text-gray-800">Tools</a>
        </div>
      </nav>

      <div className="flex px-6 py-4">
        {/* Main Content */}
        <div className="flex-1 max-w-2xl">
          <div className="text-sm text-gray-600 mb-4">
            About 847,000 results (0.42 seconds)
          </div>

          {/* Main Search Result */}
          <div className="mb-6">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex-shrink-0 mt-1"></div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-green-700 text-sm">www.googleambassador.com</span>
                  <span className="text-gray-400">›</span>
                  <span className="text-green-700 text-sm">mayur-khalse</span>
                </div>
                <h3 className="text-xl text-blue-600 cursor-pointer hover:underline mb-1">
                  Mayur Khalse – Tech Explorer | Creative Innovator | Community Builder
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  From coding projects to helping peers, I turn curiosity into solutions. I don't just use Google tools – I enable others to dream bigger with them.
                </p>
              </div>
            </div>
          </div>

          {/* Additional Results */}
          <div className="space-y-6">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-gray-100 rounded-full flex-shrink-0 mt-1"></div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-green-700 text-sm">linkedin.com</span>
                  <span className="text-gray-400">›</span>
                  <span className="text-green-700 text-sm">in</span>
                  <span className="text-gray-400">›</span>
                  <span className="text-green-700 text-sm">mayur-khalse</span>
                </div>
                <h3 className="text-xl text-blue-600 cursor-pointer hover:underline mb-1">
                  Mayur Khalse | Software Developer & Student Leader
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Computer Science student passionate about creating innovative solutions and fostering tech communities on campus.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-gray-100 rounded-full flex-shrink-0 mt-1"></div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-green-700 text-sm">github.com</span>
                  <span className="text-gray-400">›</span>
                  <span className="text-green-700 text-sm">mayurkhalse</span>
                </div>
                <h3 className="text-xl text-blue-600 cursor-pointer hover:underline mb-1">
                  MayurKhalse (Mayur Khalse) · GitHub
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Building the future, one commit at a time. Check out my latest projects including ML models and full-stack applications.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Knowledge Panel */}
        <div className="w-80 ml-8">
          <div className="bg-white border border-gray-300 rounded-lg p-4 sticky top-4">
            {/* Profile Section */}
            <div className="text-center mb-4">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full mx-auto mb-3 flex items-center justify-center">
                <User className="w-12 h-12 text-blue-600" />
              </div>
              <h2 className="text-xl font-medium text-gray-900 mb-1">Mayur Khalse</h2>
              <p className="text-sm text-gray-600">Tech Explorer & Community Builder</p>
            </div>

            {/* Skills Section */}
            <div className="mb-4">
              <h3 className="text-sm font-medium text-gray-900 mb-2">Skills</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Coding</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full">Leadership</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">Creativity</span>
                <span className="px-3 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">Community Building</span>
              </div>
            </div>

            {/* Projects Section */}
            <div className="mb-4">
              <h3 className="text-sm font-medium text-gray-900 mb-2">Notable Projects</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  Anti-Theft Doormat System
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  Shayari MERN App
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  Stock Market ML Model
                </li>
              </ul>
            </div>

            {/* Fun Fact */}
            <div className="border-t border-gray-200 pt-4">
              <h3 className="text-sm font-medium text-gray-900 mb-2">Fun Fact</h3>
              <p className="text-sm text-gray-600">Writes tech-themed shayaris ✨</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Message */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-4">
        <div className="text-center">
          <p className="text-2xl font-light tracking-wide">
            <span className="text-blue-500">B</span>
            <span className="text-red-500">e</span>
            <span className="text-yellow-500">c</span>
            <span className="text-blue-500">a</span>
            <span className="text-green-500">u</span>
            <span className="text-red-500">s</span>
            <span className="text-gray-700">e every campus needs a spark. </span>
            <span className="text-blue-500">I</span>
            <span className="text-red-500"> </span>
            <span className="text-yellow-500">c</span>
            <span className="text-blue-500">h</span>
            <span className="text-green-500">o</span>
            <span className="text-red-500">o</span>
            <span className="text-blue-500">s</span>
            <span className="text-green-500">e</span>
            <span className="text-gray-700"> to be that spark.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;