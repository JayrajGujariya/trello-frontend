export const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-blue-50 to-indigo-100 border-t border-indigo-300 h-20 flex items-center justify-center px-6">
      <div className="max-w-4xl w-full text-center">
        <p className="text-indigo-700 text-sm font-medium select-none">
          © {new Date().getFullYear()} Trello Clone. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
