export const Body = () => {
  return (
    <main className="flex flex-col justify-center items-center h-[90vh] w-full bg-gradient-to-br from-blue-50 to-indigo-100 px-6 text-center">
      <div className="max-w-4xl w-full">
        <h1 className="text-6xl font-extrabold text-indigo-900 mb-10 tracking-tight drop-shadow-md">
          Trello Clone
        </h1>
        <p className="text-xl text-indigo-700 mb-16 leading-relaxed max-w-3xl mx-auto">
          A modern project management tool to organize your tasks and boost productivity.
          Manage your workflow smoothly with boards, lists, and real-time collaboration.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-12 max-w-3xl mx-auto">
          {/* Boards Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 flex-1 transition-transform transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer">
            <h2 className="text-3xl font-semibold mb-4 text-indigo-800 border-b-4 border-indigo-500 pb-2">
              Boards
            </h2>
            <p className="text-indigo-700 text-lg leading-relaxed">
              Create and customize boards to organize your projects efficiently.
            </p>
          </div>

          {/* Lists & Cards Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 flex-1 transition-transform transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer">
            <h2 className="text-3xl font-semibold mb-4 text-indigo-800 border-b-4 border-indigo-500 pb-2">
              Lists & Cards
            </h2>
            <p className="text-indigo-700 text-lg leading-relaxed">
              Manage tasks with easy drag-and-drop lists and cards for maximum flexibility.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};
