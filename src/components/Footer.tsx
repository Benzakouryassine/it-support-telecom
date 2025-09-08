export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-gray-200">
          <p className="text-center font-mulish text-base text-gray-500 pt-8">
            © {currentYear} IT Support Telecom. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};