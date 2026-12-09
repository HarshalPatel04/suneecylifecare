const DownloadBrochureButton = () => {
  return (
    <a
      href="/PRODUCT LIST_SLPL.pdf"
      download
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-5 py-2 bg-green-600 text-white rounded-md hover:bg-blue-700 transition"
    >
      📄 Download E-Brochure
    </a>
  );
};

export default DownloadBrochureButton;
